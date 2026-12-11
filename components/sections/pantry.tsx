import { MessageButton } from "@/components/buttons";
import { ProductTile } from "@/components/product-tile";
import { SectionHeader } from "@/components/sections/section-header";
import { productsIn } from "@/lib/products";

// Pantry, microgreens, and wellness are ordered by message. Never link these to the price page.

function GroupTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-serif text-2xl text-leaf sm:text-[1.75rem]">{children}</h3>
  );
}

export function Pantry() {
  const pantry = productsIn("pantry");
  const [microgreens] = productsIn("microgreens");
  const wellness = productsIn("wellness");

  return (
    <section aria-labelledby="pantry-title">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <SectionHeader
          id="pantry-title"
          title="Pantry, microgreens, and wellness."
          actions={<MessageButton variant="leaf">Message us to order</MessageButton>}
        >
          <p>
            Bottled goods, spices, sweeteners, chocolate, and drinks for the kitchen, plus
            microgreens and products for body care and the garden.
          </p>
          <p>These aren&rsquo;t on the weekly price list. Message us with what you&rsquo;d like.</p>
        </SectionHeader>

        <div className="mt-16 border-t border-leaf/15 pt-10">
          <GroupTitle>Pantry</GroupTitle>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {pantry.map((p) => (
              <ProductTile key={p.src} product={p} showCategory />
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-12 border-t border-leaf/15 pt-10 lg:grid-cols-[1fr_3fr] lg:gap-10">
          <div>
            <GroupTitle>Microgreens</GroupTitle>
            <ProductTile product={microgreens} className="mt-6 max-w-[16rem] lg:max-w-none" />
          </div>
          <div className="lg:border-l lg:border-leaf/15 lg:pl-10">
            <GroupTitle>Wellness &amp; farm care</GroupTitle>
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4">
              {wellness.map((p) => (
                <ProductTile key={p.src} product={p} showCategory />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3">
          <MessageButton variant="leaf">Message us to order</MessageButton>
          <p className="text-[0.9375rem] text-ink/60">Tell us the product and how many you need.</p>
        </div>
      </div>
    </section>
  );
}
