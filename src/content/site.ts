/**
 * Firm details. Everything set to null is unknown and stays off the page
 * until it is filled in.
 */
export const site = {
  name: "RAS & Co.",
  descriptor: "Chartered Accountants",
  /** Final address, e.g. "https://example.in". While null, search engines are asked not to index the site. */
  url: null as string | null,
  contactPerson: "Ritesh Shah",
  whatsapp: "919879468680",
  phones: [
    { display: "98794 68680", tel: "+919879468680" },
    { display: "82006 63928", tel: "+918200663928" },
    { display: "97269 81390", tel: "+919726981390" },
  ],
  email: null as string | null,
  /** AMFI registration number, e.g. "ARN-123456". */
  arn: null as string | null,
  /** ICAI firm registration number. */
  frn: null as string | null,
  offices: [
    { city: "Navsari", coords: "20.95° N  72.95° E", address: null as string | null },
    { city: "Bardoli", coords: "21.12° N  73.11° E", address: null as string | null },
    { city: "Surat", coords: "21.17° N  72.83° E", address: null as string | null },
  ],
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Mutual funds", href: "/services/mutual-funds/" },
  { label: "Due dates", href: "/due-dates/" },
  { label: "Contact", href: "/contact/" },
];
