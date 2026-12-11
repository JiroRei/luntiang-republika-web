import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { expectedFarmPath, resolveFarmImage, type FarmSlot } from "@/lib/farm";
import { cn } from "@/lib/utils";

type Props = {
  slot: FarmSlot;
  sizes: string;
  className?: string;
  preload?: boolean;
};

/**
 * A photo slot backed by public/FARM/<slot.id>.<ext>. Shows the photo when the
 * file exists, otherwise an on-brand placeholder naming the file to add.
 * The parent sets the size; this fills it.
 */
export function FarmPhoto({ slot, sizes, className, preload }: Props) {
  const src = resolveFarmImage(slot);

  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-sprout", className)}>
        <Image src={src} alt={slot.alt} fill sizes={sizes} preload={preload} className="object-cover" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Photo coming soon: ${slot.label}`}
      className={cn(
        "crop-rows relative flex items-end overflow-hidden text-leaf",
        className,
      )}
    >
      <div className="m-3 flex max-w-[calc(100%-1.5rem)] items-start gap-2.5 rounded-md bg-paper/90 px-3 py-2.5 backdrop-blur-sm sm:m-4">
        <ImagePlus aria-hidden className="mt-0.5 size-4 shrink-0 text-field" />
        <div className="min-w-0 text-[0.8125rem] leading-snug">
          <p className="font-medium">{slot.label}</p>
          <p className="break-all font-mono text-[0.75rem] text-ink/60">{expectedFarmPath(slot)}</p>
        </div>
      </div>
    </div>
  );
}
