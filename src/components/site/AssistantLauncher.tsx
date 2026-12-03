import { lazy, Suspense, useState } from "react";
import { MessageCircle, X } from "lucide-react";

const AssistantChat = lazy(() => import("./AssistantChat"));

export function AssistantLauncher() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open ? (
        <Suspense
          fallback={
            <div className="fixed bottom-24 left-4 z-50 rounded-sm border border-border bg-card px-4 py-3 text-sm text-muted-foreground shadow-2xl">
              در حال آماده‌سازی...
            </div>
          }
        >
          <AssistantChat onClose={() => setOpen(false)} />
        </Suspense>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="گفت‌وگو با دستیار اکسین‌توربو"
        className="fixed bottom-24 left-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-primary/50 bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:bottom-6 sm:left-6"
      >
        <MessageCircle size={23} strokeWidth={2} />
      </button>
    </>
  );
}
