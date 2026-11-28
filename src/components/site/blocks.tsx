import { Link } from "@tanstack/react-router";
import { ArrowLeft, Plus, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { FIELD_CASES, SYMPTOMS, pad } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Highlighted caution or qualification. */
export function Notice({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "flex gap-4 border border-primary/45 bg-primary/[0.07] px-5 py-5 sm:px-7 sm:py-6",
        className,
      )}
    >
      <TriangleAlert aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="font-bold text-foreground">{title}</p>
        <p className="mt-1.5 text-[15px] text-muted-foreground">{children}</p>
      </div>
    </aside>
  );
}

/** Symptom-led entry points into the troubleshooting hub. */
export function SymptomIndex({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4", className)}>
      {SYMPTOMS.map((s, i) => (
        <li key={s.id} className="flex bg-background">
          <Link
            to="/troubleshooting"
            hash={s.id}
            className="group flex min-w-0 flex-1 items-center gap-4 px-5 py-5 transition-colors hover:bg-card"
          >
            <span className="tech text-xs text-line transition-colors group-hover:text-primary">
              {pad(i + 1)}
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-bold text-foreground">{s.title}</span>
              <span className="tech mt-0.5 text-right text-[10px] text-muted-foreground">
                {s.tag}
              </span>
            </span>
            <ArrowLeft
              aria-hidden="true"
              className="size-4 shrink-0 text-line transition-all group-hover:-translate-x-1 group-hover:text-primary"
            />
          </Link>
        </li>
      ))}
      <li className="flex bg-card">
        <Link
          to="/troubleshooting"
          hash="cases"
          className="group flex min-w-0 flex-1 items-center gap-4 px-5 py-5 transition-colors hover:bg-surface"
        >
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="font-bold text-primary">نمونه‌های کارگاهی</span>
            <span className="tech mt-0.5 text-right text-[10px] text-muted-foreground">
              CASE STUDIES
            </span>
          </span>
          <ArrowLeft
            aria-hidden="true"
            className="size-4 shrink-0 text-primary transition-transform group-hover:-translate-x-1"
          />
        </Link>
      </li>
    </ul>
  );
}

/** Question and answer list that opens without scripting. */
export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <Plus
              aria-hidden="true"
              className="size-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-6 text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Anonymized examples from the workshop. */
export function CaseList({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-5 md:grid-cols-2 xl:grid-cols-3", className)}>
      {FIELD_CASES.map((c, i) => (
        <li key={c.id} className="flex">
          <article className="reveal flex flex-1 flex-col border border-border bg-card p-6 sm:p-7">
            <p className="flex items-center justify-between gap-4 text-xs text-muted-foreground">
              <span className="tech text-primary">CASE {pad(i + 1)}</span>
              <span>{c.vehicle}</span>
            </p>
            <h3 className="mt-4 text-xl font-extrabold">{c.topic}</h3>
            <dl className="mt-5 flex-1 space-y-4 text-[15px]">
              <div>
                <dt className="text-xs font-semibold text-steel">در این خودرو</dt>
                <dd className="mt-1 text-muted-foreground">{c.finding}</dd>
              </div>
              <div className="border-r-2 border-primary pr-4">
                <dt className="text-xs font-semibold text-primary">نکتهٔ کار</dt>
                <dd className="mt-1">{c.lesson}</dd>
              </div>
            </dl>
            {c.symptom ? (
              <Link
                to="/troubleshooting"
                hash={c.symptom}
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-glow"
              >
                بررسی‌های مرتبط
                <ArrowLeft
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:-translate-x-1"
                />
              </Link>
            ) : (
              <Link
                to="/installation"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-glow"
              >
                راهنمای نصب
                <ArrowLeft
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:-translate-x-1"
                />
              </Link>
            )}
          </article>
        </li>
      ))}
    </ul>
  );
}