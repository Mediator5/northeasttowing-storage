import { img } from "./images";

export type Service = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  intro: string;
  image: string;
  gallery: string[];
  includes: { title: string; text: string }[];
  ready: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "towing",
    title: "Towing",
    kicker: "Breakdowns and collisions",
    summary:
      "Call for help transporting your vehicle after a breakdown or collision. Have your location and vehicle details handy.",
    intro:
      "When your car won't go any further, we get it off the road and to where it needs to be: your home, a repair shop, or our secure yard. Our drivers handle every vehicle as if it were their own.",
    image: img.towTruckRoad,
    gallery: [img.flatbedLoading, img.collisionFlatbed, img.towTruckStreet],
    includes: [
      { title: "Breakdown towing", text: "Engine, transmission or electrical trouble that leaves you stuck." },
      { title: "Collision towing", text: "Careful recovery after an accident, with storage until you're ready." },
      { title: "Flatbed transport", text: "Wheels-off transport for low, lifted, AWD and high-value vehicles." },
      { title: "Shop and dealer moves", text: "Scheduled transport between homes, shops and dealerships." },
    ],
    ready: [
      "Your exact location, cross street or nearest exit",
      "Year, make, model and color of the vehicle",
      "What happened and whether the car rolls and steers",
      "Where you want the vehicle taken",
    ],
    faqs: [
      {
        q: "Can you take my car to the shop I choose?",
        a: "Tell us the destination when you call. We'll confirm the route and the cost before we hook up.",
      },
      {
        q: "Can I ride along in the tow truck?",
        a: "Ask the dispatcher when you call. It depends on the truck and the situation at the scene.",
      },
      {
        q: "What if my car was in an accident?",
        a: "Make sure everyone is safe and police have been called if needed. Then call us with your location and we'll talk you through the next steps.",
      },
    ],
  },
  {
    slug: "roadside-assistance",
    title: "Roadside assistance",
    kicker: "Help where you're stopped",
    summary:
      "Tell us what happened and where you're stopped so we can discuss the help you need.",
    intro:
      "Not every problem needs a tow. A dead battery, a flat tire or keys locked inside can often be sorted out right where you are, so you can get back on your way.",
    image: img.engineNight,
    gallery: [img.flatTire, img.jumperCables, img.keyHandoff],
    includes: [
      { title: "Jump starts", text: "A boost for a dead battery so you can drive to a shop or home." },
      { title: "Flat tire help", text: "We swap the flat for your spare so you can roll again." },
      { title: "Lockouts", text: "Help getting back into your vehicle when the keys are inside." },
      { title: "Fuel delivery", text: "Enough fuel to get you to the nearest station." },
    ],
    ready: [
      "Where you're stopped and which direction you were headed",
      "What the car is doing: no start, flat, locked out, out of fuel",
      "Whether you have a usable spare tire",
      "A phone number we can reach you on",
    ],
    faqs: [
      {
        q: "What if roadside help doesn't fix the problem?",
        a: "We'll talk through towing options with you on the spot, so you're not left waiting twice.",
      },
      {
        q: "Should I stay in my car while I wait?",
        a: "If you're on a busy road, stay buckled in with your hazard lights on, or move well away from traffic if it's safe. Your safety comes first.",
      },
    ],
  },
  {
    slug: "vehicle-storage",
    title: "Vehicle storage",
    kicker: "Secure yard on Homestead Rd.",
    summary:
      "Call before heading over to confirm your vehicle's location and what to bring for pickup.",
    intro:
      "Your vehicle stays in our yard at 8740 Homestead Rd. until you're ready for it. A quick call before you come saves you a wasted trip: we'll confirm it's here and tell you exactly what to bring.",
    image: img.storageLot,
    gallery: [img.securityFence, img.securityCamera, img.keyHandoff],
    includes: [
      { title: "Secure yard", text: "Vehicles are kept in our lot in Northeast Houston until release." },
      { title: "Clear pickup steps", text: "We tell you what to bring before you leave home." },
      { title: "After-tow storage", text: "Short-term storage while you sort out repairs or insurance." },
      { title: "Careful release", text: "Vehicles are released only to the owner or an authorized person." },
    ],
    ready: [
      "A valid government-issued photo ID",
      "Proof of ownership, such as title or current registration",
      "Proof of insurance, if asked",
      "Payment for any towing and storage fees",
    ],
    faqs: [
      {
        q: "How do I find out if my vehicle is at your yard?",
        a: "Call 713-340-8800 with the plate number or VIN, plus the make and model. We'll confirm before you make the trip.",
      },
      {
        q: "Can someone else pick up my vehicle?",
        a: "Call first. We'll explain what an authorized person needs to bring so the release goes smoothly.",
      },
      {
        q: "Where is the storage yard?",
        a: "8740 Homestead Rd., Houston, TX 77016. Use the directions button on this page to open it in Google Maps.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
