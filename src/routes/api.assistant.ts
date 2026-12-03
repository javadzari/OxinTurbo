import { createFileRoute } from "@tanstack/react-router";
import postgres, { type Sql } from "postgres";
import {
  CASES,
  DIFFERENTIALS,
  DISTINCTIONS,
  FAQ,
  FAULT_CODES,
  FIELD_CASES,
  GLOSSARY,
  STEPS,
  SYMPTOMS,
  TECHNOLOGIES,
} from "../lib/content";

const VISITOR_LIMIT = 5;
const IP_LIMIT = 30;
const MAX_QUESTION_LENGTH = 1200;
const MAX_OUTPUT_TOKENS = 450;
const DEFAULT_AI_BASE_URL = "https://api.1xai.ir/v1";
const DEFAULT_AI_MODEL = "gpt-5.4-nano";

type Visitor = { id: string; cookie?: string };
type QuotaResult =
  | { allowed: true; count: number }
  | { allowed: false; reason: "visitor_limit" | "ip_limit" | "daily_limit" | "monthly_limit" };

let database: Sql | undefined;
let schemaReady: Promise<void> | undefined;

function iranDay() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return parts;
}

function iranMonth() {
  return iranDay().slice(0, 7) + "-01";
}

function readCookie(header: string | null, name: string) {
  const item = header?.split(";").map((part) => part.trim()).find((part) => part.startsWith(name + "="));
  return item ? item.slice(name.length + 1) : undefined;
}

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function signVisitor(id: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(id));
  return toBase64Url(new Uint8Array(signature));
}

async function getVisitor(request: Request, secret: string): Promise<Visitor> {
  const raw = readCookie(request.headers.get("cookie"), "oxin_visitor");
  if (raw) {
    const [id, signature] = raw.split(".");
    if (id && signature && /^[0-9a-f-]{36}$/i.test(id)) {
      const expected = await signVisitor(id, secret);
      if (signature === expected) return { id };
    }
  }

  const id = crypto.randomUUID();
  const signature = await signVisitor(id, secret);
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return {
    id,
    cookie: `oxin_visitor=${id}.${signature}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${secure}`,
  };
}

function json(data: unknown, status = 200, cookie?: string) {
  const headers = new Headers({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  if (cookie) headers.append("set-cookie", cookie);
  return new Response(JSON.stringify(data), { status, headers });
}

function env(name: string) {
  return process.env[name]?.trim() ?? "";
}

function configReady() {
  return Boolean(env("DATABASE_URL") && env("OXIN_ASSISTANT_COOKIE_SECRET").length >= 32 && env("OXIN_AI_API_KEY"));
}

function logAssistantError(scope: string, error: unknown) {
  const connectionString = env("DATABASE_URL");
  const redact = (value: unknown) => {
    const detail = typeof value === "string" ? value : String(value ?? "");
    return connectionString ? detail.split(connectionString).join("[redacted database URL]") : detail;
  };
  if (error && typeof error === "object") {
    const item = error as {
      name?: unknown;
      message?: unknown;
      code?: unknown;
      errno?: unknown;
      syscall?: unknown;
      address?: unknown;
      port?: unknown;
      cause?: { name?: unknown; message?: unknown; code?: unknown } | unknown;
    };
    const cause = item.cause && typeof item.cause === "object"
      ? item.cause as { name?: unknown; message?: unknown; code?: unknown }
      : undefined;
    const details = {
      name: redact(item.name),
      message: redact(item.message),
      code: redact(item.code),
      errno: redact(item.errno),
      syscall: redact(item.syscall),
      address: redact(item.address),
      port: redact(item.port),
      cause: cause ? {
        name: redact(cause.name),
        message: redact(cause.message),
        code: redact(cause.code),
      } : undefined,
    };
    console.error(`[Oxin Assistant] ${scope}:`, JSON.stringify(details));
    return;
  }
  console.error(`[Oxin Assistant] ${scope}: ${redact(error)}`);
}

async function getDatabase() {
  const connectionString = env("DATABASE_URL");
  if (!connectionString) throw new Error("DATABASE_URL is not configured");

  if (!database) {
    database = postgres(connectionString, {
      max: 3,
      idle_timeout: 20,
      connect_timeout: 8,
      ssl: "require",
      sslnegotiation: "direct",
    });
  }

  if (!schemaReady) {
    schemaReady = (async () => {
      await database`
        CREATE TABLE IF NOT EXISTS oxin_assistant_visitor_usage (
          visitor_id TEXT NOT NULL,
          usage_day DATE NOT NULL,
          question_count INTEGER NOT NULL DEFAULT 0,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (visitor_id, usage_day)
        )
      `;
      await database`
        CREATE TABLE IF NOT EXISTS oxin_assistant_ip_usage (
          ip_hash TEXT NOT NULL,
          usage_day DATE NOT NULL,
          question_count INTEGER NOT NULL DEFAULT 0,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (ip_hash, usage_day)
        )
      `;
      await database`
        CREATE TABLE IF NOT EXISTS oxin_assistant_global_usage (
          usage_day DATE PRIMARY KEY,
          question_count INTEGER NOT NULL DEFAULT 0,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await database`
        CREATE TABLE IF NOT EXISTS oxin_assistant_monthly_usage (
          usage_month DATE PRIMARY KEY,
          question_count INTEGER NOT NULL DEFAULT 0,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((error) => {
      schemaReady = undefined;
      throw error;
    });
  }

  await schemaReady;
  return database;
}

async function hashIp(request: Request, secret: string) {
  const forwarded = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!forwarded) return undefined;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(forwarded));
  return toBase64Url(new Uint8Array(signature));
}

async function readRemaining(db: Sql, visitorId: string) {
  const [row] = await db`
    SELECT question_count
    FROM oxin_assistant_visitor_usage
    WHERE visitor_id = ${visitorId} AND usage_day = ${iranDay()}::date
  `;
  return Math.max(0, VISITOR_LIMIT - Number(row?.["question_count"] ?? 0));
}

async function reserveQuota(db: Sql, visitorId: string, ipHash: string | undefined): Promise<QuotaResult> {
  const day = iranDay();
  const dailyLimit = Number.parseInt(env("OXIN_AI_DAILY_LIMIT") || "50", 10);
  const monthlyLimit = Number.parseInt(env("OXIN_AI_MONTHLY_LIMIT") || "1000", 10);
  if (!Number.isFinite(dailyLimit) || dailyLimit < 1) return { allowed: false, reason: "daily_limit" };
  if (!Number.isFinite(monthlyLimit) || monthlyLimit < 1) return { allowed: false, reason: "monthly_limit" };

  try {
    return await db.begin(async (tx) => {
      const [visitor] = await tx`
        INSERT INTO oxin_assistant_visitor_usage (visitor_id, usage_day, question_count)
        VALUES (${visitorId}, ${day}::date, 1)
        ON CONFLICT (visitor_id, usage_day)
        DO UPDATE SET question_count = oxin_assistant_visitor_usage.question_count + 1, updated_at = NOW()
        WHERE oxin_assistant_visitor_usage.question_count < ${VISITOR_LIMIT}
        RETURNING question_count
      `;
      if (!visitor) return { allowed: false, reason: "visitor_limit" } as const;

      if (ipHash) {
        const [ip] = await tx`
          INSERT INTO oxin_assistant_ip_usage (ip_hash, usage_day, question_count)
          VALUES (${ipHash}, ${day}::date, 1)
          ON CONFLICT (ip_hash, usage_day)
          DO UPDATE SET question_count = oxin_assistant_ip_usage.question_count + 1, updated_at = NOW()
          WHERE oxin_assistant_ip_usage.question_count < ${IP_LIMIT}
          RETURNING question_count
        `;
        if (!ip) throw new Error("OXIN_IP_LIMIT");
      }

      const [global] = await tx`
        INSERT INTO oxin_assistant_global_usage (usage_day, question_count)
        VALUES (${day}::date, 1)
        ON CONFLICT (usage_day)
        DO UPDATE SET question_count = oxin_assistant_global_usage.question_count + 1, updated_at = NOW()
        WHERE oxin_assistant_global_usage.question_count < ${dailyLimit}
        RETURNING question_count
      `;
      if (!global) throw new Error("OXIN_DAILY_LIMIT");

      const [monthly] = await tx`
        INSERT INTO oxin_assistant_monthly_usage (usage_month, question_count)
        VALUES (${iranMonth()}::date, 1)
        ON CONFLICT (usage_month)
        DO UPDATE SET question_count = oxin_assistant_monthly_usage.question_count + 1, updated_at = NOW()
        WHERE oxin_assistant_monthly_usage.question_count < ${monthlyLimit}
        RETURNING question_count
      `;
      if (!monthly) throw new Error("OXIN_MONTHLY_LIMIT");

      return { allowed: true, count: Number(visitor["question_count"]) } as const;
    });
  } catch (error) {
    if (error instanceof Error && error.message === "OXIN_IP_LIMIT") return { allowed: false, reason: "ip_limit" };
    if (error instanceof Error && error.message === "OXIN_DAILY_LIMIT") return { allowed: false, reason: "daily_limit" };
    if (error instanceof Error && error.message === "OXIN_MONTHLY_LIMIT") return { allowed: false, reason: "monthly_limit" };
    throw error;
  }
}

async function refundQuota(db: Sql, visitorId: string, ipHash: string | undefined) {
  const day = iranDay();
  await db.begin(async (tx) => {
    await tx`UPDATE oxin_assistant_visitor_usage SET question_count = GREATEST(0, question_count - 1), updated_at = NOW() WHERE visitor_id = ${visitorId} AND usage_day = ${day}::date`;
    await tx`UPDATE oxin_assistant_global_usage SET question_count = GREATEST(0, question_count - 1), updated_at = NOW() WHERE usage_day = ${day}::date`;
    await tx`UPDATE oxin_assistant_monthly_usage SET question_count = GREATEST(0, question_count - 1), updated_at = NOW() WHERE usage_month = ${iranMonth()}::date`;
    if (ipHash) {
      await tx`UPDATE oxin_assistant_ip_usage SET question_count = GREATEST(0, question_count - 1), updated_at = NOW() WHERE ip_hash = ${ipHash} AND usage_day = ${day}::date`;
    }
  });
}

const SITE_KNOWLEDGE = [
  "پرونده‌های واقعی کارگاه:",
  ...FIELD_CASES.map((item) => `- ${item.vehicle} | ${item.topic}: ${item.finding} درس: ${item.lesson}`),
  "نشانه‌ها و مسیرهای عیب‌یابی:",
  ...SYMPTOMS.map((item) =>
    `- ${item.title}: ${item.what} علل محتمل: ${item.causes.slice(0, 3).join("؛ ")} بررسی: ${item.checks.slice(0, 3).join("؛ ")} گام بعد: ${item.next}`,
  ),
  "کدهای خطای سایت:",
  ...FAULT_CODES.map((item) => `- ${item.code}: ${item.name}؛ نوع: ${item.kind}؛ بررسی: ${item.check}`),
  "پرسش‌های متداول:",
  ...FAQ.map((item) => `- ${item.q} ${item.a}`),
  "مفاهیم فنی:",
  ...GLOSSARY.map((item) => `- ${item.fa} (${item.en}): ${item.text}`),
  "فناوری‌های توربو:",
  ...TECHNOLOGIES.map((item) => `- ${item.fa}: ${item.how} ویژگی: ${item.trait}`),
  "راهنمای نصب:",
  ...STEPS.map((item) => `- ${item.title}: ${item.text} کنترل: ${item.check}`),
  "نمونه‌های آسیب:",
  ...CASES.map((item) => `- ${item.title}: ${item.summary} نشانه‌ها: ${item.signs.slice(0, 3).join("؛ ")} علل: ${item.causes.slice(0, 3).join("؛ ")}`),
  "تفاوت‌های مهم:",
  ...DISTINCTIONS.map((item) => `- ${item.a} در برابر ${item.b}: ${item.text}`),
  "موارد افتراقی:",
  ...DIFFERENTIALS.map((item) => `- ${item.title}: ${item.text}`),
].join("\n");

const SYSTEM_PROMPT = `تو دستیار فنی اکسین‌توربو هستی و فقط به زبان فارسی پاسخ می‌دهی.
وظیفه‌ات کمک به فهم اولیه و مسیر عیب‌یابی توربوشارژر است، نه اعلام تشخیص قطعی از راه دور.
قواعد قطعی:
- از روی یک کد خطا، صدای موتور، دود یا روغن‌ریزی به‌تنهایی خرابی توربو را قطعی اعلام نکن.
- کد خطا فقط سرنخ است؛ میان خطای مدار سنسور و خطای واقعی فشار تفاوت بگذار و قبل از پیشنهاد تعویض قطعه، داده زنده، سنسور، سیم‌کشی، سوکت، شلنگ‌ها، عملگر و مسیر کنترل را متناسب با نشانه‌ها بررسی کن.
- در روغن‌ریزی، مسیر تغذیه و برگشت روغن، فشار روغن موتور، تهویه کارتل، واشرها و علت اصلی را هم مطرح کن؛ تعویض توربو به‌تنهایی همیشه راه‌حل نیست.
- اگر اطلاعات کافی نیست، دقیقاً بگو برای نتیجه‌گیری به بررسی بیشتر نیاز است و حداکثر سه سؤال مشخص بپرس.
- دستور خطرناک برای بازکردن توربو، کار با موتور روشن یا دست‌کاری عملگر و تنظیمات کارخانه نده.
- پاسخ‌ها کوتاه، کاربردی و مرحله‌ای باشند. از ساختن قیمت، موجودی قطعه، مشخصات خودرو یا تجربه کارگاهی خودداری کن.
- محتوای سایت و پرونده‌های کارگاه منبع راهنما هستند؛ آن‌ها را به همه خودروها تعمیم نده و اگر جزئیات یک پرونده ثبت نشده، حدس نزن.
- برای خرید، قیمت، بررسی حضوری یا راهنمایی مستقیم، فقط مشتری را به خود اکسین‌توربو ارجاع بده.
دانش محتوای سایت و پرونده‌های کارگاه:
${SITE_KNOWLEDGE}`;

async function askModel(question: string) {
  const baseUrl = (env("OXIN_AI_BASE_URL") || DEFAULT_AI_BASE_URL).replace(/\/+$/, "");
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${env("OXIN_AI_API_KEY")}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: env("OXIN_AI_MODEL") || DEFAULT_AI_MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: question },
      ],
      max_completion_tokens: MAX_OUTPUT_TOKENS,
      temperature: 0.2,
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`AI provider returned ${response.status}`);
  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const answer = payload.choices?.[0]?.message?.content?.trim();
  if (!answer) throw new Error("AI provider returned an empty answer");
  return answer;
}

export const Route = createFileRoute("/api/assistant")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!configReady()) return json({ configured: false, remaining: 0, limit: VISITOR_LIMIT }, 503);
        try {
          const visitor = await getVisitor(request, env("OXIN_ASSISTANT_COOKIE_SECRET"));
          const db = await getDatabase();
          const remaining = await readRemaining(db, visitor.id);
          return json({ configured: true, remaining, limit: VISITOR_LIMIT }, 200, visitor.cookie);
        } catch (error) {
          logAssistantError("GET /api/assistant database/quota failure", error);
          return json({ configured: false, remaining: 0, limit: VISITOR_LIMIT, error: "service_unavailable" }, 503);
        }
      },
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (origin) {
          try {
            if (new URL(origin).origin !== new URL(request.url).origin) {
              return json({ error: "invalid_origin" }, 403);
            }
          } catch {
            return json({ error: "invalid_origin" }, 403);
          }
        }
        const contentLength = Number(request.headers.get("content-length") || "0");
        if (contentLength > 4096) return json({ error: "request_too_large" }, 413);
        if (!configReady()) return json({ error: "not_configured" }, 503);

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json({ error: "invalid_json" }, 400);
        }
        const question =
          body && typeof body === "object" && "question" in body && typeof body.question === "string"
            ? body.question.trim()
            : "";
        if (!question || question.length > MAX_QUESTION_LENGTH) {
          return json({ error: "invalid_question", maxLength: MAX_QUESTION_LENGTH }, 400);
        }

        try {
          const visitor = await getVisitor(request, env("OXIN_ASSISTANT_COOKIE_SECRET"));
          const db = await getDatabase();
          const ipHash = await hashIp(request, env("OXIN_ASSISTANT_COOKIE_SECRET"));
          const quota = await reserveQuota(db, visitor.id, ipHash);

          if (!quota.allowed) {
            const remaining = quota.reason === "visitor_limit" ? 0 : await readRemaining(db, visitor.id);
            return json({ error: quota.reason, remaining, limit: VISITOR_LIMIT }, 429, visitor.cookie);
          }

          try {
            const answer = await askModel(question);
            return json(
              { answer, remaining: Math.max(0, VISITOR_LIMIT - quota.count), limit: VISITOR_LIMIT },
              200,
              visitor.cookie,
            );
          } catch {
            await refundQuota(db, visitor.id, ipHash);
            return json(
              { error: "provider_unavailable", remaining: await readRemaining(db, visitor.id), limit: VISITOR_LIMIT },
              502,
              visitor.cookie,
            );
          }
        } catch (error) {
          logAssistantError("POST /api/assistant database/quota failure", error);
          return json({ error: "service_unavailable" }, 503);
        }
      },
    },
  },
});
