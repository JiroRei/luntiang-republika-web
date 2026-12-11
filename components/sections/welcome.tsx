import { site } from "@/lib/site";

export function Welcome() {
  return (
    <section id="about" className="border-t border-leaf/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.2fr] md:gap-16 lg:px-10 lg:py-28">
        <h2 className="display text-4xl sm:text-5xl">
          Farming that works for people, land, and livelihood.
        </h2>
        <div className="max-w-[62ch] space-y-5 font-serif text-xl leading-[1.6] text-ink/85">
          <p>
            Welcome to {site.name}. We practice sustainable farming that keeps three things in
            balance: our commitment to the people around us, care for the land and water, and a
            farm that pays its own way.
          </p>
          <p>
            Getting that balance right is how we support local farmers and communities while
            protecting the environment we all depend on.
          </p>
          <p className="pt-2 font-sans text-[0.9375rem] leading-relaxed text-ink/60">
            {site.name} is run by {site.legalName} at {site.address}.
          </p>
        </div>
      </div>
    </section>
  );
}
