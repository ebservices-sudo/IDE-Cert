// Company facts shown across the site. Change them here, not in components.

export const site = {
  name: "IDE Cert",
  legalName: "IDE Cert SH.P.K.",
  disciplines: ["Inspection", "Design", "Engineering", "Certification"],
  url: "https://idecert.com",
  owner: "Dr. sc. Shpetim Lajqi",
  phones: [
    { display: "+383 44 259 771", href: "tel:+38344259771" },
    { display: "+383 49 720 630", href: "tel:+38349720630" },
  ],
  /** Main address for questions about products, orders and services. */
  email: "sales@idecert.com",
  /** Direct address for people who want to reach the owner personally. */
  ownerEmail: "shpetim.lajqi@idecert.com",
  address: {
    street: "Odhise Paskali, Lagja Qendresa",
    locality: "Çagllavicë",
    postalCode: "10000",
    city: "Prishtinë",
    country: "Republic of Kosovo",
    countryCode: "XK",
  },
  deliveryNote: "Delivery across Kosovo and the Balkans",
  /** Website credit in the footer. Set url to make the name a link (https://ebservicesks.com once that site is ready). */
  credit: { name: "EB Services", url: null as string | null },
} as const;

export const shop = {
  /** Kosovo VAT, included in all shown prices. */
  vatRate: 0.18,
  currency: "EUR",
  // TODO(client): typical lead time from order to delivery, e.g. "7–14 working days".
  // While null, product pages say the delivery date is confirmed after ordering.
  leadTime: null as string | null,
  /** Most metres of rope per cut-to-length line. Longer pieces go through a quote. */
  maxCutLength: 500,
} as const;

export const mainNav = [
  { label: "Services", labelSq: "Shërbimet", href: "/#sherbimet" },
  { label: "What we certify", labelSq: "Çfarë certifikojmë", href: "/#certify" },
  { label: "Projects", labelSq: "Projektet", href: "/projects" },
  { label: "About", labelSq: "Rreth nesh", href: "/#rreth-nesh" },
  { label: "Contact", labelSq: "Kontakt", href: "/#kontakt" },
] as const;

export const legalNav = [
  { label: "Shipping & returns", labelSq: "Dërgesa dhe kthimet", href: "/shipping-returns" },
  { label: "Terms", labelSq: "Kushtet", href: "/terms" },
  { label: "Privacy", labelSq: "Privatësia", href: "/privacy" },
] as const;

export const legal = {
  /**
   * TODO(client): the terms, privacy and shipping/returns texts are drafts
   * written from the shop's agreed set-up. Have them reviewed (ideally by a
   * Kosovo lawyer), then set this to true to remove the draft notice.
   */
  reviewed: false,
  lastUpdated: "12 October 2026",
} as const;
