import { useEffect, useState } from "react";

type ReferencePriceResponse = {
  priceToman: number;
  checkedAt: string;
  source: string;
};

export function useDenaReferencePrice(enabled = true) {
  const [priceToman, setPriceToman] = useState(34_000_000);
  const [checkedAt, setCheckedAt] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let active = true;
    const refresh = async () => {
      try {
        const response = await fetch("/api/reference-prices/dena-plus", {
          headers: { Accept: "application/json" },
        });
        if (!response.ok) return;

        const data = (await response.json()) as ReferencePriceResponse;
        if (
          active &&
          Number.isSafeInteger(data.priceToman) &&
          data.priceToman >= 1_000_000 &&
          data.priceToman <= 500_000_000
        ) {
          setPriceToman(data.priceToman);
          setCheckedAt(data.checkedAt);
        }
      } catch {
        // Keep the last known reference price if the source is temporarily unavailable.
      }
    };

    void refresh();
    const interval = window.setInterval(() => void refresh(), 10 * 60 * 1000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [enabled]);

  return { priceToman, checkedAt };
}
