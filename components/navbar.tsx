"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { buttonClass } from "@/components/buttons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "#products", label: "Products" },
  { href: "#stays", label: "Farm Stays" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    // The seal sits on a white background, so the bar stays pure white.
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow",
        scrolled && "shadow-[0_1px_0_rgb(28_90_46/0.12)]",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10"
      >
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image
            src="/logo/luntiang-logo.avif"
            alt=""
            width={200}
            height={200}
            unoptimized
            className="size-10"
          />
          <span className="font-serif text-lg leading-none text-leaf sm:text-xl">
            {site.name}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6 text-[0.9375rem] font-medium text-ink/80">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-leaf">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.links.prices}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("sun", "min-h-10 px-4 py-2 text-sm")}
          >
            This week&rsquo;s prices
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-leaf md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-leaf/10 bg-white px-4 pb-6 pt-2 md:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-serif text-2xl text-leaf"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={site.links.prices}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("sun", "mt-4 w-full")}
        >
          This week&rsquo;s prices
        </a>
      </div>
    </header>
  );
}
