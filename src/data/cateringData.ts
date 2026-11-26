/**
 * Build-time brand record for Hanif Food & Caterers.
 * Facebook’s public page (https://www.facebook.com/haniffoodcaterers/) is
 * login-walled, so this file freezes what was still readable without a session:
 * the intro line, phone numbers on posts, and event menus from public reels
 * and posts (North Nazimabad, Cantt, Shahrah-e-Faisal, Gulistan-e-Johar,
 * Sakhi Hasan, Sky Deck). Merged with the verified Karachi brief. Nothing
 * here is scraped in the browser.
 */

export const brand = {
  name: "Hanif Food & Caterers",
  short: "Hanif Food",
  owner: "Atif Hanif",
  tagline: "Quality Food For Quality People’s",
  facebook: "https://www.facebook.com/haniffoodcaterers/",
  facebookEmbed:
    "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fhaniffoodcaterers%2F&tabs=timeline&width=500&height=560&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true",
  email: "atif65938@gmail.com",
  phones: [
    { display: "+92 333 2187562", tel: "+923332187562", whatsapp: true },
    { display: "0333-2187563", tel: "+923332187563", whatsapp: false },
  ],
  whatsappE164: "923332187562",
  address: {
    line: "Laloo Khait, Block 10, Liaquatabad Town, Near Sariya Market",
    city: "Karachi",
    region: "Sindh",
    postal: "74600",
    country: "Pakistan",
  },
  coverage:
    "All across Karachi — banquets, marriage halls, clubs, farmhouses, and home events — plus nearby surrounding areas.",
} as const;

export const areas = [
  "Liaquatabad",
  "Nazimabad",
  "North Nazimabad",
  "Gulshan-e-Iqbal",
  "PECHS",
  "Clifton",
  "DHA",
  "Shahrah-e-Faisal",
  "Gulistan-e-Johar",
  "Sakhi Hasan",
  "Malir",
  "Cantt",
  "Highway Farmhouses",
  "Surrounding areas",
] as const;

export const CATEGORY_IDS = [
  "all",
  "curries",
  "biryani",
  "bbq",
  "seafood",
  "desserts",
  "stations",
] as const;

export type MenuCat = (typeof CATEGORY_IDS)[number];

export type DishCategory = Exclude<MenuCat, "all">;

export const categories: { id: MenuCat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "curries", label: "Curries & Qorma" },
  { id: "biryani", label: "Biryani & Pulao" },
  { id: "bbq", label: "Live BBQ & Tandoor" },
  { id: "seafood", label: "Seafood" },
  { id: "desserts", label: "Desserts & Sweets" },
  { id: "stations", label: "Live Stations" },
];

export function parseCat(value: unknown): MenuCat {
  if (typeof value === "string" && (CATEGORY_IDS as readonly string[]).includes(value)) {
    return value as MenuCat;
  }
  return "all";
}

export type Dish = {
  id: string;
  name: string;
  category: DishCategory;
  blurb: string;
  /** Where this plate actually showed up on their public Facebook menus. */
  served?: string;
  image: string;
  imageAlt: string;
};

const curry = "/images/qorma.jpg";
const curryAlt = "Bowl of slow-cooked chicken curry with cream and herbs";
const handi = "/images/curry2.jpg";
const handiAlt = "Copper bowl of chicken curry with coriander";
const kofta = "/images/kebab.jpg";
const koftaAlt = "Kofta curry in a black pan with herbs";
const rice = "/images/rice.jpg";
const riceAlt = "Saffron biryani in a brass serving pot";
const rice2 = "/images/wm-biryani.jpg";
const rice2Alt = "Mutton biryani with fried onions in a silver pot";
const tikka = "/images/bbq.jpg";
const tikkaAlt = "Charred chicken tikka pieces with peppers";
const grill = "/images/pex-grill.jpg";
const grillAlt = "Meat and vegetable skewers over charcoal";
const fish = "/images/fish.jpg";
const fishAlt = "Crisp fried fish with greens and lemon";
const thali = "/images/spread.jpg";
const thaliAlt = "Festive multi-bowl catering spread on a brass tray";
const chai = "/images/tea.jpg";
const chaiAlt = "Masala chai poured into glass cups";
const starter = "/images/pex-biryani.jpg";
const starterAlt = "Golden fried savory bites with chutneys";
const fry = "/images/live.jpg";
const fryAlt = "Crisp fried snacks with herbs";
const platter = "/images/platter.jpg";
const platterAlt = "Plated chicken, rice, and flatbread";

export const dishes: Dish[] = [
  {
    id: "chicken-badami-qorma",
    name: "Chicken Badami Qorma",
    category: "curries",
    blurb: "Nutty, slow qorma finished with almond — a quiet luxury on the Nikah table.",
    served: "Emerald Banquet, Sakhi Hasan · 350-guest Nikah",
    image: curry,
    imageAlt: curryAlt,
  },
  {
    id: "mutton-qorma-badami",
    name: "Mutton Qorma Badami",
    category: "curries",
    blurb: "Deep mutton qorma, badam-rich and meant for a full Baraat service.",
    served: "The Grand Marquee, Cantt · 850 guests",
    image: kofta,
    imageAlt: koftaAlt,
  },
  {
    id: "mutton-white-qorma",
    name: "Mutton White Qorma",
    category: "curries",
    blurb: "Pale, yoghurt-tender white qorma. No colour, all gravy.",
    served: "Venetian Banquet · 350-guest Valima",
    image: curry,
    imageAlt: curryAlt,
  },
  {
    id: "chicken-qorma",
    name: "Chicken Qorma",
    category: "curries",
    blurb: "The Karachi wedding classic — whole spices, fried onion, and a glossy gravy.",
    image: handi,
    imageAlt: handiAlt,
  },
  {
    id: "chicken-koyla-karahi",
    name: "Chicken Koyla Karahi",
    category: "curries",
    blurb: "Coal-smoked karahi, finished live so the table smells like the kitchen.",
    served: "Roop Banquet, North Nazimabad · 700-guest Baraat",
    image: handi,
    imageAlt: handiAlt,
  },
  {
    id: "mutton-karahi",
    name: "Mutton Karahi",
    category: "curries",
    blurb: "Tomato-forward mutton karahi, the plate guests ask for twice.",
    served: "Taj Marquee, Shahrah-e-Faisal · 225-guest Valima",
    image: kofta,
    imageAlt: koftaAlt,
  },
  {
    id: "white-karahi",
    name: "White Karahi",
    category: "curries",
    blurb: "Cream, black pepper, and ginger — the softer karahi beside a spicy biryani.",
    image: curry,
    imageAlt: curryAlt,
  },
  {
    id: "mutton-green-stew",
    name: "Mutton Green Stew",
    category: "curries",
    blurb: "Herb-green mutton stew, lighter than qorma and just as serious.",
    served: "Sheraton Banquet, Gulistan-e-Johar · 250-guest Baraat",
    image: handi,
    imageAlt: handiAlt,
  },
  {
    id: "mughlai-handi",
    name: "Mughlai Handi",
    category: "curries",
    blurb: "A sealed handi of cream, kewra, and slow meat for the signature tier.",
    image: kofta,
    imageAlt: koftaAlt,
  },
  {
    id: "beef-biryani-raseely",
    name: "Beef Biryani (Raseely)",
    category: "biryani",
    blurb: "Moist, spice-stained beef biryani — the rice they keep posting after every hall.",
    served: "Sheraton Banquet & Emerald Banquet",
    image: rice,
    imageAlt: riceAlt,
  },
  {
    id: "beef-biryani-spicy",
    name: "Beef Biryani, Spicy",
    category: "biryani",
    blurb: "The hotter raseely pot: long grain, fried onion, and a proper mirch line.",
    served: "Sky Deck Banquet, North Nazimabad · 500 guests",
    image: rice2,
    imageAlt: rice2Alt,
  },
  {
    id: "chicken-biryani-raseely",
    name: "Chicken Biryani (Raseely)",
    category: "biryani",
    blurb: "Saffron chicken biryani with enough gravy that the rice never goes dry.",
    served: "Taj Marquee, near Awami Markaz",
    image: rice,
    imageAlt: riceAlt,
  },
  {
    id: "yakhni-pulao",
    name: "Yakhni Pulao",
    category: "biryani",
    blurb: "Stock-scented pulao for guests who want the meat without the biryani heat.",
    image: rice2,
    imageAlt: rice2Alt,
  },
  {
    id: "seekh-kabab",
    name: "Seekh Kabab",
    category: "bbq",
    blurb: "Minced seekh off the coal, served while the skewers are still loud.",
    image: grill,
    imageAlt: grillAlt,
  },
  {
    id: "malai-boti",
    name: "Chicken Malai Boti",
    category: "bbq",
    blurb: "Cream-marinade boti, pale and charred at the edges.",
    served: "Taj Marquee Valima menu",
    image: tikka,
    imageAlt: tikkaAlt,
  },
  {
    id: "balochi-tikka",
    name: "Chicken Balochi Tikka",
    category: "bbq",
    blurb: "Coarse spice, high heat, the tikka that anchors their Baraat grills.",
    served: "Sky Deck & Taj Marquee",
    image: tikka,
    imageAlt: tikkaAlt,
  },
  {
    id: "bihari-tikka",
    name: "Chicken Bihari Tikka",
    category: "bbq",
    blurb: "Papaya-tender Bihari tikka, a Venetian Banquet regular.",
    served: "Venetian Banquet Valima",
    image: grill,
    imageAlt: grillAlt,
  },
  {
    id: "labneese-grilled",
    name: "Chicken Labneese Grilled",
    category: "bbq",
    blurb: "Yoghurt-grilled chicken, milder than tikka and always on the big menus.",
    served: "Roop, Sheraton, and Emerald Banquet",
    image: tikka,
    imageAlt: tikkaAlt,
  },
  {
    id: "chicken-tikka",
    name: "Chicken Tikka",
    category: "bbq",
    blurb: "Straight tandoor tikka — lemon, chat masala, no ceremony.",
    served: "The Grand Marquee, Cantt",
    image: grill,
    imageAlt: grillAlt,
  },
  {
    id: "dynamite-chicken",
    name: "Dynamite Chicken",
    category: "bbq",
    blurb: "Crisp chicken in a warm, sharp sauce. A starter that disappears first.",
    served: "Taj Marquee & Sheraton Banquet",
    image: fry,
    imageAlt: fryAlt,
  },
  {
    id: "eclair-kabab",
    name: "Eclair Kabab",
    category: "bbq",
    blurb: "Soft, cream-centred kabab — written “Eclear” on their Valima menus.",
    served: "Taj Marquee, Shahrah-e-Faisal",
    image: kofta,
    imageAlt: koftaAlt,
  },
  {
    id: "noratan-kabab",
    name: "Noratan Kabab",
    category: "bbq",
    blurb: "A mixed-seekh style kabab from the Venetian Valima service.",
    served: "Venetian Banquet",
    image: grill,
    imageAlt: grillAlt,
  },
  {
    id: "cordon-bleu",
    name: "Chicken Cordon Bleu",
    category: "bbq",
    blurb: "Stuffed chicken for halls that want one continental plate beside the desi line.",
    served: "The Grand Marquee, Cantt · 850 guests",
    image: platter,
    imageAlt: platterAlt,
  },
  {
    id: "lahori-fried-fish",
    name: "Lahori Fried Fish",
    category: "seafood",
    blurb: "Gram-batter fish, hot from the kadhai, with lemon and chaat.",
    image: fish,
    imageAlt: fishAlt,
  },
  {
    id: "fish-fry",
    name: "Fish Fry",
    category: "seafood",
    blurb: "Their simpler fry — crisp, spiced, and plated for the seafood course.",
    served: "Listed across their event films",
    image: fish,
    imageAlt: fishAlt,
  },
  {
    id: "prawn-tempura",
    name: "Prawn Tempura",
    category: "seafood",
    blurb: "Light prawn fry for Valima menus that want a coastal note.",
    served: "Mentioned on their Venetian service film",
    image: fish,
    imageAlt: fishAlt,
  },
  {
    id: "gulab-jamun-live",
    name: "Gulab Jamun (Live)",
    category: "desserts",
    blurb: "Fried to order and soaked while guests are still on the grill.",
    served: "Taj Marquee Valima",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "gajar-halwa",
    name: "Gajar ka Halwa",
    category: "desserts",
    blurb: "Carrot halwa loaded with dry fruit — their Nikah sweet at Emerald.",
    served: "Emerald Banquet, Sakhi Hasan",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "gajrela",
    name: "Gajrela",
    category: "desserts",
    blurb: "The home-style gajrela, looser and milkier than banquet halwa.",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "shahi-tukray",
    name: "Shahi Tukray",
    category: "desserts",
    blurb: "Saffron-soaked bread pudding with rabri, cut for the head table.",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "rabri-kheer",
    name: "Rabri Kheer",
    category: "desserts",
    blurb: "Slow kheer thickened toward rabri, finished with pistachio.",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "doodh-dulari",
    name: "Doodh Dulari with Rasmalai",
    category: "desserts",
    blurb: "A milk sweet with rasmalai, written up after the Gulistan-e-Johar Baraat.",
    served: "Sheraton Banquet · 250 guests",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "cherry-crunch",
    name: "Cherry Crunch Cocktail",
    category: "desserts",
    blurb: "Cold cherry crunch with cashew and almond — their big-Baraat closer.",
    served: "Roop Banquet & Sky Deck",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "cicilion-ice-cream",
    name: "Cicilion Ice Cream",
    category: "desserts",
    blurb: "The ice cream they spell Cicilion — scoops beside the live gulab jamun.",
    served: "Roop, Sky Deck, and Taj Marquee",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "aloobukhara",
    name: "Aloobukhara Sweet Sauce",
    category: "desserts",
    blurb: "A plum sauce on the Sky Deck Baraat, beside the salad bar.",
    served: "Sky Deck Banquet · 500 guests",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "live-jalebi",
    name: "Live Jalebi",
    category: "stations",
    blurb: "Hot spirals into warm syrup. The station people cross the hall for.",
    image: fry,
    imageAlt: fryAlt,
  },
  {
    id: "chai-station",
    name: "Live Chai Station",
    category: "stations",
    blurb: "Doodh patti poured through the last hour, after the rice is gone.",
    image: chai,
    imageAlt: chaiAlt,
  },
  {
    id: "salad-bar",
    name: "Salad Bar",
    category: "stations",
    blurb: "Fruit, veg, and the “diamond” salad bar they run at full halls.",
    served: "Roop, Taj, Sky Deck, Emerald",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "welcome-juices",
    name: "Welcome Juices",
    category: "stations",
    blurb: "Mango, grapefruit, pomegranate, guava, pineapple mocktail — on arrival.",
    served: "Across their 2024 hall menus",
    image: chai,
    imageAlt: chaiAlt,
  },
  {
    id: "raita",
    name: "Raita",
    category: "stations",
    blurb: "Cool yoghurt with the biryani. On every menu they publish.",
    image: thali,
    imageAlt: thaliAlt,
  },
  {
    id: "breads",
    name: "Kulcha, Naan, Taftan & Sheermal",
    category: "stations",
    blurb: "Roghni kulcha, toast roti, nan, taftan, and sheermal — baked for the hall.",
    served: "Grand Marquee, Taj, Emerald, Sky Deck",
    image: platter,
    imageAlt: platterAlt,
  },
  {
    id: "cheese-strips",
    name: "Chicken Cheese Strips",
    category: "stations",
    blurb: "Crisp strips with a cheese pull, often paired with fries.",
    served: "Roop, Sheraton, Sky Deck, Emerald",
    image: fry,
    imageAlt: fryAlt,
  },
  {
    id: "one-bite-sandwich",
    name: "Chicken One-Bite Sandwich",
    category: "stations",
    blurb: "The “Cnopi” starter from the Taj Marquee Valima.",
    served: "Taj Marquee · 225 guests",
    image: starter,
    imageAlt: starterAlt,
  },
  {
    id: "fries",
    name: "French Fries",
    category: "stations",
    blurb: "Plain, hot, and always next to the cheese strips.",
    served: "Roop Banquet · 700 guests",
    image: starter,
    imageAlt: starterAlt,
  },
];

export const services = [
  {
    id: "baraat",
    title: "Baraat & Valima Receptions",
    copy: "Full halls from 225 to 1,000-plus. Rice landed hot, grill still moving, dessert before the rush.",
    image: "/images/pex-banquet.jpg",
    imageAlt: "White-linen reception tables set for a formal dinner",
  },
  {
    id: "nikah",
    title: "Nikah & Mehndi Ceremonies",
    copy: "A tighter service for the nikah morning or a colour-heavy mehndi night — same kitchen, different pace.",
    image: "/images/wedding.jpg",
    imageAlt: "Outdoor reception tables dressed in white",
  },
  {
    id: "corporate",
    title: "Corporate & Club Events",
    copy: "Clubs and office gatherings that still want a proper Karachi menu, not a lukewarm tray.",
    image: "/images/tables.jpg",
    imageAlt: "Quiet dining room with white tablecloths and warm light",
  },
  {
    id: "family",
    title: "Intimate Family Gatherings",
    copy: "Home dinners and small walimas. The same pots, scaled to the house, not a banquet floor.",
    image: "/images/platter.jpg",
    imageAlt: "Family-style platter of chicken, rice, and bread",
  },
] as const;

export const eventTypes = [
  { id: "baraat", label: "Baraat & Valima" },
  { id: "nikah", label: "Nikah & Mehndi" },
  { id: "corporate", label: "Corporate & Club" },
  { id: "family", label: "Intimate Family Gathering" },
] as const;

export type EventTypeId = (typeof eventTypes)[number]["id"];

export const tiers = [
  {
    id: "classic",
    label: "Classic",
    detail: "One biryani, one qorma or karahi, a BBQ item, breads, raita, salad, and a sweet.",
  },
  {
    id: "royal",
    label: "Royal",
    detail: "Dual gravies, raseely biryani, live BBQ, kulcha and naan, a salad bar, and dessert.",
  },
  {
    id: "signature",
    label: "Signature",
    detail: "Premium qorma, seafood, live jalebi and chai, and a dressed dessert bar.",
  },
] as const;

export type TierId = (typeof tiers)[number]["id"];

export const highlights = [
  {
    guests: "700",
    kind: "Baraat",
    place: "Roop Banquet, North Nazimabad",
    menu: "Spicy beef biryani, chicken koyla karahi, labneese grilled, cheese strips, cherry crunch, Cicilion ice cream, kulcha and toast roti.",
  },
  {
    guests: "850",
    kind: "Baraat",
    place: "The Grand Marquee, Cantt Station",
    menu: "Beef biryani, mutton qorma badami, chicken cordon bleu, chicken tikka, sheermal, and salad.",
  },
  {
    guests: "500",
    kind: "Baraat",
    place: "Sky Deck Banquet, North Nazimabad",
    menu: "Beef biryani, chicken koyla karahi, Balochi tikka, cheese strips, aloobukhara, ice cream.",
  },
  {
    guests: "350",
    kind: "Nikah",
    place: "Emerald Banquet, Sakhi Hasan",
    menu: "Beef raseely biryani, chicken badami qorma, labneese grilled, gajar halwa with dry fruit.",
  },
  {
    guests: "350",
    kind: "Valima",
    place: "Venetian Banquet",
    menu: "Beef biryani, mutton white qorma, Bihari tikka, Noratan kabab, dessert bar.",
  },
  {
    guests: "250",
    kind: "Baraat",
    place: "Sheraton Banquet, Gulistan-e-Johar",
    menu: "Beef biryani, mutton green stew, labneese grilled, doodh dulari with rasmalai.",
  },
  {
    guests: "225",
    kind: "Valima",
    place: "Taj Marquee, Shahrah-e-Faisal",
    menu: "Chicken biryani, mutton karahi, malai boti, Balochi tikka, live gulab jamun.",
  },
] as const;

export const reviews = [
  {
    name: "Bilal Khan",
    quote: "Your all dishes owsum good taste mashallah.",
    context: "After the 250-guest Baraat at Sheraton Banquet, Gulistan-e-Johar · Facebook",
  },
] as const;

export function categoryLabel(id: DishCategory) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function whatsappLink(text: string) {
  return `https://wa.me/${brand.whatsappE164}?text=${encodeURIComponent(text)}`;
}

export function quoteMessage(input: {
  eventLabel: string;
  guestsLabel: string;
  tierLabel: string;
  tierDetail: string;
  dishes: string[];
  note?: string;
}) {
  const lines = [
    "Assalam o Alaikum Hanif Food & Caterers,",
    "",
    "I would like a catering quote.",
    `Event: ${input.eventLabel}`,
    `Guests: ${input.guestsLabel}`,
    `Menu tier: ${input.tierLabel} — ${input.tierDetail}`,
  ];
  if (input.dishes.length) {
    lines.push("", "Dishes on my list:");
    for (const name of input.dishes) lines.push(`• ${name}`);
  }
  if (input.note?.trim()) {
    lines.push("", `Note: ${input.note.trim()}`);
  }
  lines.push("", "Please share availability and a custom menu.");
  return lines.join("\n");
}
