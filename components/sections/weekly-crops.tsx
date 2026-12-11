import { LinkButton, MessageButton } from "@/components/buttons";
import { CropTabs } from "@/components/crop-tabs";
import { SectionHeader } from "@/components/sections/section-header";
import { categoriesIn } from "@/lib/products";
import { site } from "@/lib/site";

export function WeeklyCrops() {
  return (
    <section aria-labelledby="weekly-crops-title" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <SectionHeader
          id="weekly-crops-title"
          title="Weekly crops."
          actions={
            <>
              <LinkButton href={site.links.prices} variant="sun">
                See this week&rsquo;s prices
              </LinkButton>
              <MessageButton variant="outline">Become a suki</MessageButton>
            </>
          }
        >
          <p>
            Vegetables, fruits, eggs, and meat, priced fresh each week. Our regular customers, our
            sukis, order from their own personal link.
          </p>
          <p>
            Check the price list to see what&rsquo;s available this week, or message us to become
            a suki.
          </p>
        </SectionHeader>

        <div className="mt-14">
          <CropTabs categories={categoriesIn("weekly")} />
        </div>
      </div>
    </section>
  );
}
