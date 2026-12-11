import fs from "node:fs";
import path from "node:path";

/**
 * Photo slots for farm and accommodation images. Drop a file named
 * `<slot>.<ext>` into public/FARM/ and it replaces the placeholder.
 * See public/FARM/README.md.
 */

export const FARM_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "avif"] as const;

export type FarmSlot = {
  /** File name without extension, e.g. "tourism-1". */
  id: string;
  /** Short human label shown on the placeholder. */
  label: string;
  /** Alt text used once the photo exists. */
  alt: string;
};

export const farmSlots = {
  hero: {
    id: "hero",
    label: "Wide hero photo",
    alt: "Fields at Luntiang Republika in Alfonso, Cavite",
  },
  tourism: [
    { id: "tourism-1", label: "Farm tourism photo 1", alt: "Farm tourism at Luntiang Republika" },
    { id: "tourism-2", label: "Farm tourism photo 2", alt: "Farm tourism at Luntiang Republika" },
    { id: "tourism-3", label: "Farm tourism photo 3", alt: "Farm tourism at Luntiang Republika" },
  ],
  stays: [
    { id: "stay-1", label: "Accommodation photo 1", alt: "Accommodation at Luntiang Republika" },
    { id: "stay-2", label: "Accommodation photo 2", alt: "Accommodation at Luntiang Republika" },
    { id: "stay-3", label: "Accommodation photo 3", alt: "Accommodation at Luntiang Republika" },
  ],
} satisfies {
  hero: FarmSlot;
  tourism: FarmSlot[];
  stays: FarmSlot[];
};

/** Path shown on placeholders, relative to the repo root. */
export function expectedFarmPath(slot: FarmSlot) {
  return `public/FARM/${slot.id}.jpg`;
}

/** Public URL of the slot's photo, or null if no matching file exists yet. */
export function resolveFarmImage(slot: FarmSlot): string | null {
  let files: string[];
  try {
    files = fs.readdirSync(path.join(process.cwd(), "public", "FARM"));
  } catch {
    return null;
  }
  // Match case-insensitively but return the real file name, so "Hero.JPG"
  // works on Windows and on case-sensitive Linux hosts alike.
  const wanted = new Set<string>(FARM_EXTENSIONS.map((ext) => `${slot.id}.${ext}`));
  const file = files.find((f) => wanted.has(f.toLowerCase()));
  return file ? `/FARM/${encodeURIComponent(file)}` : null;
}
