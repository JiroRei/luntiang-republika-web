import { MessageButton } from "@/components/buttons";
import { FarmPhoto } from "@/components/farm-photo";
import { farmSlots, type FarmSlot } from "@/lib/farm";
import { cn } from "@/lib/utils";

/** One large photo beside two stacked ones; `flip` mirrors the arrangement. */
function PhotoSet({ title, slots, flip }: { title: string; slots: FarmSlot[]; flip?: boolean }) {
  const [main, ...rest] = slots;
  return (
    <div>
      <h3 className="font-serif text-2xl text-leaf sm:text-[1.75rem]">{title}</h3>
      <div className="mt-6 grid gap-3 sm:gap-4 md:grid-cols-3">
        <FarmPhoto
          slot={main}
          sizes="(min-width: 768px) 66vw, 100vw"
          className={cn("aspect-[4/3] rounded-md md:col-span-2 md:aspect-auto md:min-h-[26rem]", flip && "md:order-2")}
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-1">
          {rest.map((slot) => (
            <FarmPhoto
              key={slot.id}
              slot={slot}
              sizes="(min-width: 768px) 33vw, 50vw"
              className="aspect-square rounded-md md:aspect-[4/3]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Stays() {
  return (
    <section id="stays" aria-labelledby="stays-title" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <h2 id="stays-title" className="display text-4xl sm:text-5xl">
            Farm tourism &amp; stays.
          </h2>
          <div>
            <p className="max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink/75">
              Luntiang Republika offers farm tourism and accommodation at the farm in Alfonso,
              Cavite. Message us to book your visit or stay.
            </p>
            <MessageButton variant="sun" className="mt-6">
              Message us to book
            </MessageButton>
          </div>
        </div>

        <div className="mt-14 space-y-14">
          <PhotoSet title="Farm tourism" slots={farmSlots.tourism} />
          <PhotoSet title="Accommodation" slots={farmSlots.stays} flip />
        </div>
      </div>
    </section>
  );
}
