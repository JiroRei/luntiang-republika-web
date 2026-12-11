import { MessageButton } from "@/components/buttons";
import { site } from "@/lib/site";

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-paper font-serif text-lg text-leaf"
      >
        {n}
      </span>
      <span className="pt-1 leading-relaxed">{children}</span>
    </li>
  );
}

export function Ordering() {
  return (
    <section aria-labelledby="ordering-title" className="bg-sprout">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <h2 id="ordering-title" className="display text-3xl sm:text-4xl">
          How ordering works.
        </h2>

        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="font-serif text-2xl text-leaf">Weekly crops</h3>
            <p className="mt-1 text-[0.9375rem] text-ink/60">Vegetables, fruits, eggs, and meat</p>
            <ol className="mt-6 space-y-4 text-ink/85">
              <Step n={1}>
                Check{" "}
                <a
                  href={site.links.prices}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-river underline decoration-river/40 underline-offset-4 hover:decoration-river"
                >
                  this week&rsquo;s prices
                </a>
                . The list is updated weekly and is for viewing only.
              </Step>
              <Step n={2}>Already a suki? Order from your personal link.</Step>
              <Step n={3}>New here? Message us to become a suki and get your own link.</Step>
            </ol>
          </div>

          <div className="md:border-l md:border-leaf/15 md:pl-16">
            <h3 className="font-serif text-2xl text-leaf">Pantry, microgreens &amp; wellness</h3>
            <p className="mt-1 text-[0.9375rem] text-ink/60">Ordered separately, by message</p>
            <ol className="mt-6 space-y-4 text-ink/85">
              <Step n={1}>Pick what you&rsquo;d like from the products above.</Step>
              <Step n={2}>Message us with the products and quantities.</Step>
            </ol>
            <MessageButton variant="leaf" className="mt-8">
              Message us to order
            </MessageButton>
          </div>
        </div>
      </div>
    </section>
  );
}
