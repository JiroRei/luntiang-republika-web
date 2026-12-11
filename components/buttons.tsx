import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

type Variant = "sun" | "leaf" | "outline" | "outline-light";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold leading-tight transition-colors";

const variants: Record<Variant, string> = {
  sun: "bg-sun text-leaf-deep hover:bg-[#f7cf47]",
  leaf: "bg-leaf text-paper hover:bg-leaf-deep",
  outline: "border border-leaf/30 text-leaf hover:border-leaf hover:bg-leaf/5",
  "outline-light": "border border-paper/40 text-paper hover:border-paper hover:bg-paper/10",
};

export function buttonClass(variant: Variant = "sun", className?: string) {
  return cn(base, variants[variant], className);
}

type LinkButtonProps = {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

/** Link styled as a button. External URLs open in a new tab. */
export function LinkButton({ href, variant, className, children }: LinkButtonProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={buttonClass(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/**
 * Every "message us" action goes through here. Reads site.messageUrl:
 * a real link once it is set, an inert (but visible and focusable) button until then.
 */
export function MessageButton({
  variant,
  className,
  children,
}: Omit<LinkButtonProps, "href">) {
  if (site.messageUrl) {
    return (
      <LinkButton href={site.messageUrl} variant={variant} className={className}>
        {children}
      </LinkButton>
    );
  }
  return (
    <button
      type="button"
      aria-disabled="true"
      title={`Messaging isn't set up yet. Call ${site.phone.display} for now.`}
      className={buttonClass(variant, cn("cursor-default", className))}
    >
      {children}
    </button>
  );
}
