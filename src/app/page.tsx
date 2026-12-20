import Hero from "@/components/Hero";
import ServicesBento from "@/components/ServicesBento";
import ProcessRoad from "@/components/ProcessRoad";
import PeopleSection from "@/components/PeopleSection";
import StorageSection from "@/components/StorageSection";
import MissionReveal from "@/components/MissionReveal";
import ServiceAreas from "@/components/ServiceAreas";
import Faq from "@/components/Faq";
import RequestSection from "@/components/RequestSection";
import CtaBand from "@/components/CtaBand";
import { site } from "@/lib/site";

const faqs = [
  {
    q: "How do I request a tow?",
    a: `Call ${site.phone} for the fastest help, or send the request form and we'll call you back. Tell us where the vehicle is, what it is, and where it needs to go.`,
  },
  {
    q: "What should I have ready when I call?",
    a: "Your location (address, cross street or highway exit), the year, make, model and color of the vehicle, what happened, and where you want it taken.",
  },
  {
    q: "Do I always need a tow?",
    a: "Not always. Dead batteries, flat tires, lockouts and empty tanks can often be handled where you're stopped. Tell us what's going on and we'll talk through the options.",
  },
  {
    q: "How do I pick up a vehicle from your storage yard?",
    a: `Call before heading over so we can confirm the vehicle is here and tell you what to bring. The yard is at ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}.`,
  },
  {
    q: "Do you work with businesses, shops and dealerships?",
    a: "Yes. Email or use the contact form for business and fleet inquiries and we'll set up a time to talk.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesBento />
      <ProcessRoad />
      <PeopleSection />
      <ServiceAreas />
      <StorageSection />
      <MissionReveal />
      <Faq items={faqs} />
      <RequestSection />
      <CtaBand />
    </>
  );
}
