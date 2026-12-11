/**
 * Product catalog. Folder and file names mirror public/PRODUCTS exactly
 * (typos included) so image paths resolve; display names are corrected below.
 */

export type ProductGroup = "weekly" | "pantry" | "microgreens" | "wellness";

export type Product = {
  /** Display name, typo-fixed, without the size suffix. */
  name: string;
  /** Size from the file name, e.g. "200 grams". */
  size?: string;
  /** Display label of the category this product belongs to. */
  category: string;
  /** URL-encoded public path. */
  src: string;
};

export type Category = {
  slug: string;
  label: string;
  group: ProductGroup;
  products: Product[];
};

type RawCategory = {
  folder: string;
  label: string;
  group: ProductGroup;
  files: string[];
};

const RAW: RawCategory[] = [
  {
    folder: "Fresh Vegatables",
    label: "Fresh Vegetables",
    group: "weekly",
    files: [
      "Ampalaya",
      "Bellpepper",
      "Cabbage",
      "Carrots",
      "Corn",
      "Eggplant",
      "Garlic",
      "Green Papaya",
      "Jicama-Singkamas",
      "Luya",
      "Okra",
      "Onion",
      "Potato",
      "Radish",
      "Sayote",
      "Spinach",
      "Squash",
      "String Beans",
      "Sweet Potato",
    ],
  },
  {
    folder: "Fresh Fruits",
    label: "Fresh Fruits",
    group: "weekly",
    files: [
      "Bananas",
      "Calamansi",
      "Catmon",
      "Citrus",
      "Cucumber",
      "Dragon Fruit",
      "Honeydew",
      "Lemon",
      "Melon",
      "Tomatoes",
      "Waternelon",
    ],
  },
  {
    folder: "Eggs",
    label: "Eggs",
    group: "weekly",
    files: ["Fresh Eggs", "Salted Ducks Eggs"],
  },
  {
    folder: "Meat",
    label: "Meat",
    group: "weekly",
    files: ["Chicken", "Pork Meat"],
  },
  {
    folder: "Bottled Products",
    label: "Bottled Products",
    group: "pantry",
    files: [
      "Chili Flakes",
      "Classic Pork Adobo",
      "Ginataang Laing",
      "Ginataang Santol",
      "Minatamis na Kaong",
      "Pure Raw Wild Honey",
      "Spanish-Style Tulingan",
      "Sugarpalm (kaong) Spiced Vinegar",
      "Traditional-Style Pork Tapa",
    ],
  },
  {
    folder: "Spice",
    label: "Spice",
    group: "pantry",
    files: [
      "Black Batanes Garlin (85 grams)",
      "Coriander",
      "Holy Basil",
      "Organically-Grown Dried Peppercorns (250 grams)",
      "Thai Basil",
    ],
  },
  {
    folder: "Sweetener",
    label: "Sweetener",
    group: "pantry",
    files: ["Muscovado Sugar"],
  },
  {
    folder: "Chocolate",
    label: "Chocolate",
    group: "pantry",
    files: ["Tsokolate Tablea with Sugar"],
  },
  {
    folder: "Beverage",
    label: "Beverage",
    group: "pantry",
    files: [
      "Honey Calamansi Concentrate (500 milliliters)",
      "Luntian Blend Coffe (200 grams)",
    ],
  },
  {
    folder: "Microgreens",
    label: "Microgreens",
    group: "microgreens",
    files: ["Microgreens"],
  },
  {
    folder: "Bath & Body Care",
    label: "Bath & Body Care",
    group: "wellness",
    files: [
      "All Natural Bug Repellent Spray",
      "Bath and Body Oil (50 milliliters)",
      "Essential Oil",
      "Natural Lip Balm",
      "Soap",
    ],
  },
  {
    folder: "Herbal Supplement",
    label: "Herbal Supplement",
    group: "wellness",
    files: ["Healthy Brew Herbs", "Malunggay Powder"],
  },
  {
    folder: "Organic Liquid Fertilizer",
    label: "Organic Liquid Fertilizer",
    group: "wellness",
    files: ["Organic Liquid Fertilizer"],
  },
];

/** Display-only corrections for typos in the source file names. */
const NAME_FIXES: Record<string, string> = {
  Waternelon: "Watermelon",
  "Luntian Blend Coffe": "Luntian Blend Coffee",
  "Black Batanes Garlin": "Black Batanes Garlic",
  "Jicama-Singkamas": "Jicama (Singkamas)",
};

const SIZE_SUFFIX = /\s*\((\d[^)]*)\)$/;

function productImagePath(folder: string, file: string) {
  return `/PRODUCTS/${encodeURIComponent(folder)}/${encodeURIComponent(`${file}.avif`)}`;
}

function toProduct(raw: RawCategory, file: string): Product {
  const match = file.match(SIZE_SUFFIX);
  const base = match ? file.slice(0, match.index) : file;
  return {
    name: NAME_FIXES[base] ?? base,
    size: match?.[1],
    category: raw.label,
    src: productImagePath(raw.folder, file),
  };
}

function slugify(label: string) {
  return label
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const categories: Category[] = RAW.map((raw) => ({
  slug: slugify(raw.label),
  label: raw.label,
  group: raw.group,
  products: raw.files.map((file) => toProduct(raw, file)),
}));

export function categoriesIn(group: ProductGroup) {
  return categories.filter((c) => c.group === group);
}

export function productsIn(group: ProductGroup) {
  return categoriesIn(group).flatMap((c) => c.products);
}

function find(category: string, name: string) {
  const product = categories
    .find((c) => c.label === category)
    ?.products.find((p) => p.name === name);
  if (!product) throw new Error(`Unknown product: ${category} / ${name}`);
  return product;
}

/** Photos used in the hero collage until public/FARM/hero.* exists. */
export const heroCollage: Product[] = [
  find("Fresh Vegetables", "Ampalaya"),
  find("Meat", "Chicken"),
  find("Fresh Fruits", "Dragon Fruit"),
  find("Microgreens", "Microgreens"),
  find("Fresh Vegetables", "Squash"),
  find("Bottled Products", "Pure Raw Wild Honey"),
  find("Fresh Fruits", "Calamansi"),
  find("Eggs", "Fresh Eggs"),
  find("Fresh Vegetables", "Eggplant"),
];
