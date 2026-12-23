// Central business details. Edit here and every page updates.
export const site = {
  name: "Northeast Towing & Storage, LLC",
  shortName: "Northeast Towing & Storage",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://northeasttowing-storage.com",
  phone: "832-408-8400",
  phoneHref: "tel:+18324088400",
  tollFree: "877-317-2871",
  tollFreeHref: "tel:+18773172871",
  email: "contact.northeasttowing@gmail.com",
  address: {
    street: "8740 Homestead Rd.",
    city: "Houston",
    region: "TX",
    postal: "77016",
    country: "US",
  },
  geo: { lat: 29.8632, lng: -95.3076 },
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=8740%20Homestead%20Rd%2C%20Houston%2C%20TX%2077016",
  mapsEmbed:
    "https://www.google.com/maps?q=8740+Homestead+Rd,+Houston,+TX+77016&z=14&output=embed",
  description:
    "Towing, roadside assistance, and secure vehicle storage in the Houston area. Call 832-408-8400 or toll-free 877-317-2871.",
  // Confirm these before launch. Shown in the footer, contact page and storage page.
  hours: "Call for current towing and pickup hours",
  // Nearby communities shown in the service-area ribbon. Remove any you don't cover.
  serviceAreas: [
    "Northeast Houston",
    "Kashmere Gardens",
    "Settegast",
    "Trinity Gardens",
    "Aldine",
    "Greenspoint",
    "Humble",
    "Atascocita",
    "Kingwood",
    "Channelview",
    "Galena Park",
    "Jacinto City",
    "Northshore",
    "Downtown Houston",
  ],
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/services/vehicle-storage", label: "Storage pickup" },
  { href: "/about", label: "Mission" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];
