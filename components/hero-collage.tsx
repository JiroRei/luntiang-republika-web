"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Three staggered columns of product photos. Tiles settle in once on load,
 * then the columns drift at slightly different speeds as the page scrolls.
 */
export function HeroCollage({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = [
    useTransform(scrollYProgress, [0, 1], [0, -40]),
    useTransform(scrollYProgress, [0, 1], [0, 30]),
    useTransform(scrollYProgress, [0, 1], [0, -70]),
  ];

  const columns = [0, 1, 2].map((c) => products.slice(c * 3, c * 3 + 3));

  return (
    <div ref={ref} className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4" aria-label="Some of what we grow and make" role="group">
      {columns.map((col, c) => (
        <Column key={c} y={drift[c]} className={cn(c === 1 && "mt-10 sm:mt-14", c === 2 && "mt-4 sm:mt-6")}>
          {col.map((p, r) => (
            <motion.div
              key={p.src}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + (r * 3 + c) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              // Two rows on phones keep the hero short; all three from sm up.
              className={cn("overflow-hidden rounded-md bg-sprout", r === 2 && "hidden sm:block")}
            >
              <Image
                src={p.src}
                alt={p.name}
                width={352}
                height={352}
                unoptimized
                loading="eager"
                fetchPriority={r === 0 ? "high" : "auto"}
                className="aspect-square w-full object-cover"
              />
            </motion.div>
          ))}
        </Column>
      ))}
    </div>
  );
}

function Column({
  y,
  className,
  children,
}: {
  y: MotionValue<number>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div style={{ y }} className={cn("flex flex-col gap-2.5 sm:gap-3 lg:gap-4", className)}>
      {children}
    </motion.div>
  );
}
