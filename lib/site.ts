export const site = {
  name: "Luntiang Republika",
  legalName: "LR Agriventures Corporation",
  tagline: "Sustainable Agricultural Solutions",
  url: "https://www.luntiangrepublika.org",
  description:
    "Luntiang Republika is a sustainable farm in Alfonso, Cavite. Weekly vegetables, fruits, eggs, and meat, pantry goods and microgreens, plus farm tourism and stays.",
  address: "1 Luntiang Republika, Purok 6, Taywanak Ilaya, Alfonso, Cavite",
  phone: {
    display: "0927 775 9350",
    href: "tel:+639277759350",
  },
  links: {
    facebook: "https://www.facebook.com/luntiangrepublikaecofarms/",
    /** Weekly crop price page. View-only; existing sukis order from their personal link. */
    prices: "https://suki.icarusautomation.tech/prices",
  },
  /**
   * Where every messaging button ("Become a suki", "Message us to order",
   * "Message us to book") points. While null, those buttons render but do nothing.
   * Set to e.g. an m.me link to turn them all on.
   */
  messageUrl: null as string | null,
} as const;

export type Site = typeof site;
