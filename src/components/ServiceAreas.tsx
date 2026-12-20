import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

export default function ServiceAreas() {
  const items = [...site.serviceAreas, ...site.serviceAreas];
  return (
    <section aria-label="Areas we serve" className="overflow-hidden border-y border-line bg-panel py-6">
      <div className="flex w-max marquee-track">
        {items.map((a, i) => (
          <span key={i} className="flex items-center gap-3 px-6 font-display text-2xl font-extrabold italic text-muted [font-stretch:118%]" aria-hidden={i >= site.serviceAreas.length}>
            <MapPin className="size-5 text-beacon" aria-hidden /> {a}
          </span>
        ))}
      </div>
    </section>
  );
}
