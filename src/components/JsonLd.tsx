import { site } from "@/lib/site";
import { services } from "@/lib/services";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AutomotiveBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    telephone: "+1-832-408-8400",
    contactPoint: [
      { "@type": "ContactPoint", telephone: "+1-832-408-8400", contactType: "customer service", areaServed: "US" },
      { "@type": "ContactPoint", telephone: "+1-877-317-2871", contactType: "customer service", contactOption: "TollFree", areaServed: "US" },
    ],
    email: site.email,
    image: `${site.url}/images/northeast-towing-logo.jpg`,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postal,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: site.serviceAreas.map((a) => ({ "@type": "Place", name: `${a}, TX` })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Towing and storage services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.summary },
      })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
