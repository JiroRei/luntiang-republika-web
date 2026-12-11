"use client";

import { useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { ProductTile } from "@/components/product-tile";
import type { Category } from "@/lib/products";
import { cn } from "@/lib/utils";

/** Weekly crop categories as accessible tabs (arrow keys, Home/End). */
export function CropTabs({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(0);
  // Fade only after the visitor switches tabs; the first panel renders visible.
  const [switched, setSwitched] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const select = (i: number) => {
    const next = (i + categories.length) % categories.length;
    setActive(next);
    setSwitched(true);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: categories.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  const current = categories[active];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Weekly crop categories"
        onKeyDown={onKeyDown}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        data-lenis-prevent-horizontal
      >
        {categories.map((c, i) => {
          const selected = i === active;
          return (
            <button
              key={c.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${id}-tab-${c.slug}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                setActive(i);
                setSwitched(true);
              }}
              className={cn(
                "min-h-11 shrink-0 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors",
                selected
                  ? "border-leaf bg-leaf text-paper"
                  : "border-leaf/20 text-leaf hover:border-leaf/60",
              )}
            >
              {c.label}
              <span className={cn("ml-1.5 text-[0.8125rem]", selected ? "text-paper/70" : "text-ink/45")}>
                {c.products.length}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={current.slug}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${current.slug}`}
        initial={switched ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
      >
        {current.products.map((p) => (
          <ProductTile key={p.src} product={p} />
        ))}
      </motion.div>
    </div>
  );
}
