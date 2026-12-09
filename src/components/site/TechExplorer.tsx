import { useState } from "react";
import { ChevronLeft } from "lucide-react";

import { TECHNOLOGIES, pad } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Selector for the six turbo technologies with a detail panel. */
export function TechExplorer() {
  const [active, setActive] = useState(0);
  const tech = TECHNOLOGIES[active] ?? TECHNOLOGIES[0];

  const move = (delta: number) => {
    const next = (active + delta + TECHNOLOGIES.length) % TECHNOLOGIES.length;
    setActive(next);
    document.getElementById(`tech-tab-${next}`)?.focus();
  };

  return (
    <div className="grid border border-border lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div
        role="tablist"
        aria-label="فناوری‌های توربو"
        className="grid grid-cols-2 gap-px bg-border lg:grid-cols-1"
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(1);
          } else if (e.key === "ArrowUp" || e.key === "ArrowRight") {
            e.preventDefault();
            move(-1);
          }
        }}
      >
        {TECHNOLOGIES.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tech-tab-${i}`}
              aria-selected={selected}
              aria-controls="tech-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "relative flex flex-col gap-1 py-4 pl-10 pr-5 text-right transition-colors lg:flex-row lg:items-center lg:gap-5 lg:py-5 lg:pl-12 lg:pr-7",
                selected
                  ? "bg-card text-foreground"
                  : "bg-background text-muted-foreground hover:bg-surface hover:text-foreground",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-y-0 right-0 w-0.5 transition-colors",
                  selected ? "bg-primary" : "bg-transparent",
                )}
              />
              <span className={cn("tech text-xs", selected ? "text-primary" : "text-line")}>
                {pad(i + 1)}
              </span>
              <span className="text-base font-bold lg:flex-1 lg:text-lg">{t.fa}</span>
              <span className="tech text-[10px] text-muted-foreground lg:text-[11px]">{t.en}</span>
              <ChevronLeft
                aria-hidden="true"
                className={cn(
                  "absolute left-4 top-1/2 size-4 -translate-y-1/2 transition-colors",
                  selected ? "text-primary" : "text-primary/65",
                )}
              />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="tech-panel"
        aria-labelledby={`tech-tab-${active}`}
        tabIndex={0}
        className="border-t border-border bg-card p-7 sm:p-10 lg:border-r lg:border-t-0"
      >
        <div key={tech.id} className="fade">
          <p className="tech text-xs text-primary">{tech.en}</p>
          <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">{tech.fa}</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            جنبهٔ طراحی: <span className="font-semibold text-steel">{tech.axis}</span>
          </p>
          <dl className="mt-8 space-y-7">
            <div>
              <dt className="text-sm font-semibold text-steel">سازوکار</dt>
              <dd className="mt-2 text-muted-foreground sm:text-lg">{tech.how}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-steel">ویژگی</dt>
              <dd className="mt-2 text-muted-foreground">{tech.trait}</dd>
            </div>
            <div className="border-r-2 border-primary bg-surface px-5 py-4">
              <dt className="text-sm font-semibold text-primary">نکتهٔ سرویس</dt>
              <dd className="mt-2">{tech.service}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}