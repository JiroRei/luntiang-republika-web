import Image from "next/image";
import { LinkButton, MessageButton } from "@/components/buttons";
import { site } from "@/lib/site";

// No links to the price page in the CTA band; the footer has the one "powered by Suki" link.

export function CtaBand() {
  return (
    <section id="contact" aria-labelledby="cta-title" className="bg-leaf text-paper">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
        <h2 id="cta-title" className="display max-w-[18ch] text-4xl text-paper sm:text-5xl lg:text-6xl">
          Order, book a stay, or just say hello.
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-paper/80">
          Message us, give us a call, or find us on Facebook.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <MessageButton variant="sun">Message us</MessageButton>
          <LinkButton href={site.phone.href} variant="outline-light">
            Call {site.phone.display}
          </LinkButton>
          <LinkButton href={site.links.facebook} variant="outline-light">
            Facebook
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

const nav = [
  { href: "#products", label: "Products" },
  { href: "#stays", label: "Farm Stays" },
  { href: "#about", label: "About" },
];

const linkClass = "text-ink/75 transition-colors hover:text-leaf";

export function Footer() {
  return (
    // White surface: the seal's background is white.
    <footer className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
          <div className="flex items-start gap-4">
            <Image
              src="/logo/luntiang-logo.avif"
              alt="Luntiang Republika seal"
              width={200}
              height={200}
              unoptimized
              className="size-16 shrink-0"
            />
            <div>
              <p className="font-serif text-2xl leading-tight text-leaf">{site.name}</p>
              <p className="mt-1 text-[0.9375rem] text-ink/60">{site.tagline}</p>
            </div>
          </div>

          <div>
            <h2 className="text-[0.9375rem] font-semibold text-leaf">Visit</h2>
            <address className="mt-3 text-[0.9375rem] not-italic leading-relaxed text-ink/75">
              1 Luntiang Republika, Purok 6,
              <br />
              Taywanak Ilaya, Alfonso, Cavite
            </address>
          </div>

          <div>
            <h2 className="text-[0.9375rem] font-semibold text-leaf">Contact</h2>
            <ul className="mt-3 space-y-2 text-[0.9375rem]">
              <li>
                <a href={site.phone.href} className={linkClass}>
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a href={site.links.facebook} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Facebook
                </a>
              </li>
              <li>
                <a href={site.url} className={linkClass}>
                  luntiangrepublika.org
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[0.9375rem] font-semibold text-leaf">Explore</h2>
            <ul className="mt-3 space-y-2 text-[0.9375rem]">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-leaf/10 pt-6 text-[0.8125rem] text-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {site.legalName}</p>
          <a
            href={site.links.prices}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-leaf"
          >
            Weekly orders powered by Suki
          </a>
        </div>
      </div>
    </footer>
  );
}
