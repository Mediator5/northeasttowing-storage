// Photography from Unsplash (free to use under the Unsplash License).
// Swap any of these for your own photos: drop files in /public/images
// and change the value to "/images/your-file.jpg".
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80`;

export const img = {
  logo: "/images/northeast-towing-logo.jpg",

  // Scenes
  highwayNight: u("photo-1542705959-878ca346eb20"),
  wetHighway: u("photo-1770756248904-6031ad07223f"),
  towTruckRoad: u("photo-1730514784243-f0e7f09c9f50"),
  towTruckRoad2: u("photo-1730514785075-b065c757b653"),
  flatbedLoading: u("photo-1686966933735-305bd8fe0a77"),
  collisionFlatbed: u("photo-1673187139211-1e7ec3dd60ec"),
  flatbedParked: u("photo-1777734795520-e18b5e40de5b"),
  towTruckStreet: u("photo-1742069029207-0aacf8fa4401"),
  engineNight: u("photo-1760555960753-df6dca823f7d"),
  flatTire: u("photo-1568775376697-e16970e74861"),
  jumperCables: u("photo-1597766380552-36f5c673637a"),
  keyHandoff: u("photo-1761014586544-53fe5e1f1e25"),
  storageLot: u("photo-1774929104311-23cbc0d9c1ca"),
  securityFence: u("photo-1612597644336-5a103340100d"),
  securityCamera: u("photo-1618482914248-29272d021005"),
  heavyTruck: u("photo-1592805144716-feeccccef5ac"),

  // People
  womanPhoneOutdoors: u("photo-1649261656779-59a7e8d4c39c"), // Black woman calling for help
  womanPhoneCar: u("photo-1612709060522-c989fca3b084"), // white woman on phone in car
  womanDriving: u("photo-1612709060421-596380268eaf"), // white woman driving
  manDriving: u("photo-1616805111996-e39d9a19e35c"), // Black man driving
  womanPhone: u("photo-1739271933163-8dcc7c8e8a3e"), // Black woman with phone
  mechanic: u("photo-1677938438599-a55528c41b2c"), // technician in red coveralls
  manSmiling: u("photo-1522529599102-193c0d76b5b6"), // Black man
  womanSmiling: u("photo-1611432579402-7037e3e2c1e4"), // Black woman
  manSmiling2: u("photo-1528892952291-009c663ce843"), // white man
  womanSmiling2: u("photo-1548382131-e0ebb1f0cdea"), // white woman
  manBeanie: u("photo-1621624666561-84d0107001dc"), // Black man
  manBeard: u("photo-1524854859347-bd2f42367134"), // white man
};
