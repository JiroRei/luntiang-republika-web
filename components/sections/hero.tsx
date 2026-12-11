import { buttonClass } from "@/components/buttons";
import { FarmPhoto } from "@/components/farm-photo";
import { HeroCollage } from "@/components/hero-collage";
import { farmSlots, resolveFarmImage } from "@/lib/farm";
import { heroCollage } from "@/lib/products";
import { site } from "@/lib/site";

const lede =
  "Fresh vegetables, fruits, eggs, and meat every week. Pantry goods, microgreens, and wellness products. And a farm you can visit and stay at.";

function Ctas({ light }: { light?: boolean }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a href="#products" className={buttonClass("sun")}>
        Browse products
      </a>
      <a href="#stays" className={buttonClass(light ? "outline-light" : "outline")}>
        Farm tourism &amp; stays
      </a>
    </div>
  );
}

export function Hero() {
  const hasPhoto = resolveFarmImage(farmSlots.hero) !== null;

  if (hasPhoto) {
    return (
      <section id="top" className="relative isolate flex min-h-[min(88svh,52rem)] items-end">
        <FarmPhoto slot={farmSlots.hero} sizes="100vw" preload className="absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-leaf-deep/85 via-leaf-deep/30 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-32 sm:px-6 sm:pb-20 lg:px-10">
          <p className="text-[0.9375rem] font-medium text-sun-soft">{site.tagline}</p>
          <h1 className="display mt-4 max-w-[16ch] text-[2.75rem] text-paper sm:text-6xl lg:text-7xl">
            Sustainable farming in Alfonso, Cavite.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/85">{lede}</p>
          <Ctas light />
        </div>
      </section>
    );
  }

  return (
    <section id="top" className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-10 lg:pb-24 lg:pt-20">
        <div>
          <p className="text-[0.9375rem] font-medium text-river">{site.tagline}</p>
          <h1 className="display mt-4 max-w-[14ch] text-[2.75rem] sm:text-6xl lg:text-[4.5rem]">
            Sustainable farming in Alfonso, Cavite.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{lede}</p>
          <Ctas />
        </div>
        <HeroCollage products={heroCollage} />
      </div>
    </section>
  );
}
