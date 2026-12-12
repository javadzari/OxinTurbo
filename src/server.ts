import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { DENA_REFERENCE_PRODUCT_URL, parseDenaReferencePrice } from "./lib/dena-reference-price";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

type EdgeCache = {
  match: (request: Request) => Promise<Response | undefined>;
  put: (request: Request, response: Response) => Promise<void>;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

async function getDenaReferencePrice(): Promise<Response> {
  const edgeCache = (globalThis as typeof globalThis & {
    caches?: { default?: EdgeCache };
  }).caches?.default;
  const cacheKey = new Request("https://oxinturbo.ir/__edge-cache/dena-plus-reference-price");

  try {
    const cached = await edgeCache?.match(cacheKey);
    if (cached) return cached;

    const upstream = await fetch(DENA_REFERENCE_PRODUCT_URL, {
      headers: {
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "fa-IR,fa;q=0.9,en;q=0.8",
        "User-Agent": "Mozilla/5.0 (compatible; OxinTurboPriceMonitor/1.0)",
      },
      redirect: "follow",
    });

    if (!upstream.ok) {
      throw new Error("Reference product returned HTTP " + upstream.status);
    }

    const html = await upstream.text();
    const priceToman = parseDenaReferencePrice(html);
    if (!priceToman) {
      throw new Error("The reference product ID or price could not be verified");
    }

    const payload = {
      priceToman,
      checkedAt: new Date().toISOString(),
      source: "IranTurbo1",
      referenceProductId: "4770",
    };
    const response = new Response(JSON.stringify(payload), {
      headers: {
        "Cache-Control": "public, max-age=600",
        "Content-Type": "application/json; charset=utf-8",
      },
    });

    try {
      await edgeCache?.put(cacheKey, response.clone());
    } catch (cacheError) {
      console.warn("Could not cache Dena reference price", cacheError);
    }

    return response;
  } catch (error) {
    console.error("Dena reference price refresh failed", error);
    return new Response(JSON.stringify({ error: "Reference price temporarily unavailable" }), {
      status: 503,
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "application/json; charset=utf-8",
      },
    });
  }
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      if (request.method === "GET" && url.pathname === "/api/reference-prices/dena-plus") {
        return await getDenaReferencePrice();
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};