import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { J as require_jsx_runtime, S as useRouter, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as Menu, n as TriangleAlert, t as X } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/utils-BubBet9L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var QuoteContext = (0, import_react.createContext)(null);
var STORAGE_KEY = "hanif-event-quote";
function QuoteProvider({ children }) {
	const [items, setItems] = (0, import_react.useState)([]);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) setItems(parsed.filter((item) => !!item && typeof item === "object" && typeof item.id === "string" && typeof item.name === "string"));
			}
		} catch {}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
	}, [items, ready]);
	const api = (0, import_react.useMemo)(() => ({
		items,
		open,
		setOpen,
		add: (item) => {
			setItems((prev) => prev.some((p) => p.id === item.id) ? prev : [...prev, item]);
			setOpen(true);
		},
		remove: (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
		clear: () => setItems([]),
		has: (id) => items.some((p) => p.id === id)
	}), [items, open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteContext.Provider, {
		value: api,
		children
	});
}
function useQuote() {
	const ctx = (0, import_react.useContext)(QuoteContext);
	if (!ctx) throw new Error("useQuote must be used inside QuoteProvider");
	return ctx;
}
/**
* Build-time brand record for Hanif Food & Caterers.
* Facebook’s public page (https://www.facebook.com/haniffoodcaterers/) is
* login-walled, so this file freezes what was still readable without a session:
* the intro line, phone numbers on posts, and event menus from public reels
* and posts (North Nazimabad, Cantt, Shahrah-e-Faisal, Gulistan-e-Johar,
* Sakhi Hasan, Sky Deck). Merged with the verified Karachi brief. Nothing
* here is scraped in the browser.
*/
var brand = {
	name: "Hanif Food & Caterers",
	short: "Hanif Food",
	owner: "Atif Hanif",
	tagline: "Quality Food For Quality People’s",
	facebook: "https://www.facebook.com/haniffoodcaterers/",
	facebookEmbed: "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fhaniffoodcaterers%2F&tabs=timeline&width=500&height=560&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true",
	email: "atif65938@gmail.com",
	phones: [{
		display: "+92 333 2187562",
		tel: "+923332187562",
		whatsapp: true
	}, {
		display: "0333-2187563",
		tel: "+923332187563",
		whatsapp: false
	}],
	whatsappE164: "923332187562",
	address: {
		line: "Laloo Khait, Block 10, Liaquatabad Town, Near Sariya Market",
		city: "Karachi",
		region: "Sindh",
		postal: "74600",
		country: "Pakistan"
	},
	coverage: "All across Karachi — banquets, marriage halls, clubs, farmhouses, and home events — plus nearby surrounding areas."
};
var areas = [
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
	"Surrounding areas"
];
var CATEGORY_IDS = [
	"all",
	"curries",
	"biryani",
	"bbq",
	"seafood",
	"desserts",
	"stations"
];
var categories = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "curries",
		label: "Curries & Qorma"
	},
	{
		id: "biryani",
		label: "Biryani & Pulao"
	},
	{
		id: "bbq",
		label: "Live BBQ & Tandoor"
	},
	{
		id: "seafood",
		label: "Seafood"
	},
	{
		id: "desserts",
		label: "Desserts & Sweets"
	},
	{
		id: "stations",
		label: "Live Stations"
	}
];
function parseCat(value) {
	if (typeof value === "string" && CATEGORY_IDS.includes(value)) return value;
	return "all";
}
var curry = "/images/qorma.jpg";
var curryAlt = "Bowl of slow-cooked chicken curry with cream and herbs";
var handi = "/images/curry2.jpg";
var handiAlt = "Copper bowl of chicken curry with coriander";
var kofta = "/images/kebab.jpg";
var koftaAlt = "Kofta curry in a black pan with herbs";
var rice = "/images/rice.jpg";
var riceAlt = "Saffron biryani in a brass serving pot";
var rice2 = "/images/wm-biryani.jpg";
var rice2Alt = "Mutton biryani with fried onions in a silver pot";
var tikka = "/images/bbq.jpg";
var tikkaAlt = "Charred chicken tikka pieces with peppers";
var grill = "/images/pex-grill.jpg";
var grillAlt = "Meat and vegetable skewers over charcoal";
var fish = "/images/fish.jpg";
var fishAlt = "Crisp fried fish with greens and lemon";
var thali = "/images/spread.jpg";
var thaliAlt = "Festive multi-bowl catering spread on a brass tray";
var chai = "/images/tea.jpg";
var chaiAlt = "Masala chai poured into glass cups";
var starter = "/images/pex-biryani.jpg";
var starterAlt = "Golden fried savory bites with chutneys";
var fry = "/images/live.jpg";
var fryAlt = "Crisp fried snacks with herbs";
var platter = "/images/platter.jpg";
var platterAlt = "Plated chicken, rice, and flatbread";
var dishes = [
	{
		id: "chicken-badami-qorma",
		name: "Chicken Badami Qorma",
		category: "curries",
		blurb: "Nutty, slow qorma finished with almond — a quiet luxury on the Nikah table.",
		served: "Emerald Banquet, Sakhi Hasan · 350-guest Nikah",
		image: curry,
		imageAlt: curryAlt
	},
	{
		id: "mutton-qorma-badami",
		name: "Mutton Qorma Badami",
		category: "curries",
		blurb: "Deep mutton qorma, badam-rich and meant for a full Baraat service.",
		served: "The Grand Marquee, Cantt · 850 guests",
		image: kofta,
		imageAlt: koftaAlt
	},
	{
		id: "mutton-white-qorma",
		name: "Mutton White Qorma",
		category: "curries",
		blurb: "Pale, yoghurt-tender white qorma. No colour, all gravy.",
		served: "Venetian Banquet · 350-guest Valima",
		image: curry,
		imageAlt: curryAlt
	},
	{
		id: "chicken-qorma",
		name: "Chicken Qorma",
		category: "curries",
		blurb: "The Karachi wedding classic — whole spices, fried onion, and a glossy gravy.",
		image: handi,
		imageAlt: handiAlt
	},
	{
		id: "chicken-koyla-karahi",
		name: "Chicken Koyla Karahi",
		category: "curries",
		blurb: "Coal-smoked karahi, finished live so the table smells like the kitchen.",
		served: "Roop Banquet, North Nazimabad · 700-guest Baraat",
		image: handi,
		imageAlt: handiAlt
	},
	{
		id: "mutton-karahi",
		name: "Mutton Karahi",
		category: "curries",
		blurb: "Tomato-forward mutton karahi, the plate guests ask for twice.",
		served: "Taj Marquee, Shahrah-e-Faisal · 225-guest Valima",
		image: kofta,
		imageAlt: koftaAlt
	},
	{
		id: "white-karahi",
		name: "White Karahi",
		category: "curries",
		blurb: "Cream, black pepper, and ginger — the softer karahi beside a spicy biryani.",
		image: curry,
		imageAlt: curryAlt
	},
	{
		id: "mutton-green-stew",
		name: "Mutton Green Stew",
		category: "curries",
		blurb: "Herb-green mutton stew, lighter than qorma and just as serious.",
		served: "Sheraton Banquet, Gulistan-e-Johar · 250-guest Baraat",
		image: handi,
		imageAlt: handiAlt
	},
	{
		id: "mughlai-handi",
		name: "Mughlai Handi",
		category: "curries",
		blurb: "A sealed handi of cream, kewra, and slow meat for the signature tier.",
		image: kofta,
		imageAlt: koftaAlt
	},
	{
		id: "beef-biryani-raseely",
		name: "Beef Biryani (Raseely)",
		category: "biryani",
		blurb: "Moist, spice-stained beef biryani — the rice they keep posting after every hall.",
		served: "Sheraton Banquet & Emerald Banquet",
		image: rice,
		imageAlt: riceAlt
	},
	{
		id: "beef-biryani-spicy",
		name: "Beef Biryani, Spicy",
		category: "biryani",
		blurb: "The hotter raseely pot: long grain, fried onion, and a proper mirch line.",
		served: "Sky Deck Banquet, North Nazimabad · 500 guests",
		image: rice2,
		imageAlt: rice2Alt
	},
	{
		id: "chicken-biryani-raseely",
		name: "Chicken Biryani (Raseely)",
		category: "biryani",
		blurb: "Saffron chicken biryani with enough gravy that the rice never goes dry.",
		served: "Taj Marquee, near Awami Markaz",
		image: rice,
		imageAlt: riceAlt
	},
	{
		id: "yakhni-pulao",
		name: "Yakhni Pulao",
		category: "biryani",
		blurb: "Stock-scented pulao for guests who want the meat without the biryani heat.",
		image: rice2,
		imageAlt: rice2Alt
	},
	{
		id: "seekh-kabab",
		name: "Seekh Kabab",
		category: "bbq",
		blurb: "Minced seekh off the coal, served while the skewers are still loud.",
		image: grill,
		imageAlt: grillAlt
	},
	{
		id: "malai-boti",
		name: "Chicken Malai Boti",
		category: "bbq",
		blurb: "Cream-marinade boti, pale and charred at the edges.",
		served: "Taj Marquee Valima menu",
		image: tikka,
		imageAlt: tikkaAlt
	},
	{
		id: "balochi-tikka",
		name: "Chicken Balochi Tikka",
		category: "bbq",
		blurb: "Coarse spice, high heat, the tikka that anchors their Baraat grills.",
		served: "Sky Deck & Taj Marquee",
		image: tikka,
		imageAlt: tikkaAlt
	},
	{
		id: "bihari-tikka",
		name: "Chicken Bihari Tikka",
		category: "bbq",
		blurb: "Papaya-tender Bihari tikka, a Venetian Banquet regular.",
		served: "Venetian Banquet Valima",
		image: grill,
		imageAlt: grillAlt
	},
	{
		id: "labneese-grilled",
		name: "Chicken Labneese Grilled",
		category: "bbq",
		blurb: "Yoghurt-grilled chicken, milder than tikka and always on the big menus.",
		served: "Roop, Sheraton, and Emerald Banquet",
		image: tikka,
		imageAlt: tikkaAlt
	},
	{
		id: "chicken-tikka",
		name: "Chicken Tikka",
		category: "bbq",
		blurb: "Straight tandoor tikka — lemon, chat masala, no ceremony.",
		served: "The Grand Marquee, Cantt",
		image: grill,
		imageAlt: grillAlt
	},
	{
		id: "dynamite-chicken",
		name: "Dynamite Chicken",
		category: "bbq",
		blurb: "Crisp chicken in a warm, sharp sauce. A starter that disappears first.",
		served: "Taj Marquee & Sheraton Banquet",
		image: fry,
		imageAlt: fryAlt
	},
	{
		id: "eclair-kabab",
		name: "Eclair Kabab",
		category: "bbq",
		blurb: "Soft, cream-centred kabab — written “Eclear” on their Valima menus.",
		served: "Taj Marquee, Shahrah-e-Faisal",
		image: kofta,
		imageAlt: koftaAlt
	},
	{
		id: "noratan-kabab",
		name: "Noratan Kabab",
		category: "bbq",
		blurb: "A mixed-seekh style kabab from the Venetian Valima service.",
		served: "Venetian Banquet",
		image: grill,
		imageAlt: grillAlt
	},
	{
		id: "cordon-bleu",
		name: "Chicken Cordon Bleu",
		category: "bbq",
		blurb: "Stuffed chicken for halls that want one continental plate beside the desi line.",
		served: "The Grand Marquee, Cantt · 850 guests",
		image: platter,
		imageAlt: platterAlt
	},
	{
		id: "lahori-fried-fish",
		name: "Lahori Fried Fish",
		category: "seafood",
		blurb: "Gram-batter fish, hot from the kadhai, with lemon and chaat.",
		image: fish,
		imageAlt: fishAlt
	},
	{
		id: "fish-fry",
		name: "Fish Fry",
		category: "seafood",
		blurb: "Their simpler fry — crisp, spiced, and plated for the seafood course.",
		served: "Listed across their event films",
		image: fish,
		imageAlt: fishAlt
	},
	{
		id: "prawn-tempura",
		name: "Prawn Tempura",
		category: "seafood",
		blurb: "Light prawn fry for Valima menus that want a coastal note.",
		served: "Mentioned on their Venetian service film",
		image: fish,
		imageAlt: fishAlt
	},
	{
		id: "gulab-jamun-live",
		name: "Gulab Jamun (Live)",
		category: "desserts",
		blurb: "Fried to order and soaked while guests are still on the grill.",
		served: "Taj Marquee Valima",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "gajar-halwa",
		name: "Gajar ka Halwa",
		category: "desserts",
		blurb: "Carrot halwa loaded with dry fruit — their Nikah sweet at Emerald.",
		served: "Emerald Banquet, Sakhi Hasan",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "gajrela",
		name: "Gajrela",
		category: "desserts",
		blurb: "The home-style gajrela, looser and milkier than banquet halwa.",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "shahi-tukray",
		name: "Shahi Tukray",
		category: "desserts",
		blurb: "Saffron-soaked bread pudding with rabri, cut for the head table.",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "rabri-kheer",
		name: "Rabri Kheer",
		category: "desserts",
		blurb: "Slow kheer thickened toward rabri, finished with pistachio.",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "doodh-dulari",
		name: "Doodh Dulari with Rasmalai",
		category: "desserts",
		blurb: "A milk sweet with rasmalai, written up after the Gulistan-e-Johar Baraat.",
		served: "Sheraton Banquet · 250 guests",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "cherry-crunch",
		name: "Cherry Crunch Cocktail",
		category: "desserts",
		blurb: "Cold cherry crunch with cashew and almond — their big-Baraat closer.",
		served: "Roop Banquet & Sky Deck",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "cicilion-ice-cream",
		name: "Cicilion Ice Cream",
		category: "desserts",
		blurb: "The ice cream they spell Cicilion — scoops beside the live gulab jamun.",
		served: "Roop, Sky Deck, and Taj Marquee",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "aloobukhara",
		name: "Aloobukhara Sweet Sauce",
		category: "desserts",
		blurb: "A plum sauce on the Sky Deck Baraat, beside the salad bar.",
		served: "Sky Deck Banquet · 500 guests",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "live-jalebi",
		name: "Live Jalebi",
		category: "stations",
		blurb: "Hot spirals into warm syrup. The station people cross the hall for.",
		image: fry,
		imageAlt: fryAlt
	},
	{
		id: "chai-station",
		name: "Live Chai Station",
		category: "stations",
		blurb: "Doodh patti poured through the last hour, after the rice is gone.",
		image: chai,
		imageAlt: chaiAlt
	},
	{
		id: "salad-bar",
		name: "Salad Bar",
		category: "stations",
		blurb: "Fruit, veg, and the “diamond” salad bar they run at full halls.",
		served: "Roop, Taj, Sky Deck, Emerald",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "welcome-juices",
		name: "Welcome Juices",
		category: "stations",
		blurb: "Mango, grapefruit, pomegranate, guava, pineapple mocktail — on arrival.",
		served: "Across their 2024 hall menus",
		image: chai,
		imageAlt: chaiAlt
	},
	{
		id: "raita",
		name: "Raita",
		category: "stations",
		blurb: "Cool yoghurt with the biryani. On every menu they publish.",
		image: thali,
		imageAlt: thaliAlt
	},
	{
		id: "breads",
		name: "Kulcha, Naan, Taftan & Sheermal",
		category: "stations",
		blurb: "Roghni kulcha, toast roti, nan, taftan, and sheermal — baked for the hall.",
		served: "Grand Marquee, Taj, Emerald, Sky Deck",
		image: platter,
		imageAlt: platterAlt
	},
	{
		id: "cheese-strips",
		name: "Chicken Cheese Strips",
		category: "stations",
		blurb: "Crisp strips with a cheese pull, often paired with fries.",
		served: "Roop, Sheraton, Sky Deck, Emerald",
		image: fry,
		imageAlt: fryAlt
	},
	{
		id: "one-bite-sandwich",
		name: "Chicken One-Bite Sandwich",
		category: "stations",
		blurb: "The “Cnopi” starter from the Taj Marquee Valima.",
		served: "Taj Marquee · 225 guests",
		image: starter,
		imageAlt: starterAlt
	},
	{
		id: "fries",
		name: "French Fries",
		category: "stations",
		blurb: "Plain, hot, and always next to the cheese strips.",
		served: "Roop Banquet · 700 guests",
		image: starter,
		imageAlt: starterAlt
	}
];
var services = [
	{
		id: "baraat",
		title: "Baraat & Valima Receptions",
		copy: "Full halls from 225 to 1,000-plus. Rice landed hot, grill still moving, dessert before the rush.",
		image: "/images/pex-banquet.jpg",
		imageAlt: "White-linen reception tables set for a formal dinner"
	},
	{
		id: "nikah",
		title: "Nikah & Mehndi Ceremonies",
		copy: "A tighter service for the nikah morning or a colour-heavy mehndi night — same kitchen, different pace.",
		image: "/images/wedding.jpg",
		imageAlt: "Outdoor reception tables dressed in white"
	},
	{
		id: "corporate",
		title: "Corporate & Club Events",
		copy: "Clubs and office gatherings that still want a proper Karachi menu, not a lukewarm tray.",
		image: "/images/tables.jpg",
		imageAlt: "Quiet dining room with white tablecloths and warm light"
	},
	{
		id: "family",
		title: "Intimate Family Gatherings",
		copy: "Home dinners and small walimas. The same pots, scaled to the house, not a banquet floor.",
		image: "/images/platter.jpg",
		imageAlt: "Family-style platter of chicken, rice, and bread"
	}
];
var eventTypes = [
	{
		id: "baraat",
		label: "Baraat & Valima"
	},
	{
		id: "nikah",
		label: "Nikah & Mehndi"
	},
	{
		id: "corporate",
		label: "Corporate & Club"
	},
	{
		id: "family",
		label: "Intimate Family Gathering"
	}
];
var tiers = [
	{
		id: "classic",
		label: "Classic",
		detail: "One biryani, one qorma or karahi, a BBQ item, breads, raita, salad, and a sweet."
	},
	{
		id: "royal",
		label: "Royal",
		detail: "Dual gravies, raseely biryani, live BBQ, kulcha and naan, a salad bar, and dessert."
	},
	{
		id: "signature",
		label: "Signature",
		detail: "Premium qorma, seafood, live jalebi and chai, and a dressed dessert bar."
	}
];
var highlights = [
	{
		guests: "700",
		kind: "Baraat",
		place: "Roop Banquet, North Nazimabad",
		menu: "Spicy beef biryani, chicken koyla karahi, labneese grilled, cheese strips, cherry crunch, Cicilion ice cream, kulcha and toast roti."
	},
	{
		guests: "850",
		kind: "Baraat",
		place: "The Grand Marquee, Cantt Station",
		menu: "Beef biryani, mutton qorma badami, chicken cordon bleu, chicken tikka, sheermal, and salad."
	},
	{
		guests: "500",
		kind: "Baraat",
		place: "Sky Deck Banquet, North Nazimabad",
		menu: "Beef biryani, chicken koyla karahi, Balochi tikka, cheese strips, aloobukhara, ice cream."
	},
	{
		guests: "350",
		kind: "Nikah",
		place: "Emerald Banquet, Sakhi Hasan",
		menu: "Beef raseely biryani, chicken badami qorma, labneese grilled, gajar halwa with dry fruit."
	},
	{
		guests: "350",
		kind: "Valima",
		place: "Venetian Banquet",
		menu: "Beef biryani, mutton white qorma, Bihari tikka, Noratan kabab, dessert bar."
	},
	{
		guests: "250",
		kind: "Baraat",
		place: "Sheraton Banquet, Gulistan-e-Johar",
		menu: "Beef biryani, mutton green stew, labneese grilled, doodh dulari with rasmalai."
	},
	{
		guests: "225",
		kind: "Valima",
		place: "Taj Marquee, Shahrah-e-Faisal",
		menu: "Chicken biryani, mutton karahi, malai boti, Balochi tikka, live gulab jamun."
	}
];
var reviews = [{
	name: "Bilal Khan",
	quote: "Your all dishes owsum good taste mashallah.",
	context: "After the 250-guest Baraat at Sheraton Banquet, Gulistan-e-Johar · Facebook"
}];
function categoryLabel(id) {
	return categories.find((c) => c.id === id)?.label ?? id;
}
function whatsappLink(text) {
	return `https://wa.me/${brand.whatsappE164}?text=${encodeURIComponent(text)}`;
}
function quoteMessage(input) {
	const lines = [
		"Assalam o Alaikum Hanif Food & Caterers,",
		"",
		"I would like a catering quote.",
		`Event: ${input.eventLabel}`,
		`Guests: ${input.guestsLabel}`,
		`Menu tier: ${input.tierLabel} — ${input.tierDetail}`
	];
	if (input.dishes.length) {
		lines.push("", "Dishes on my list:");
		for (const name of input.dishes) lines.push(`• ${name}`);
	}
	if (input.note?.trim()) lines.push("", `Note: ${input.note.trim()}`);
	lines.push("", "Please share availability and a custom menu.");
	return lines.join("\n");
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-D-Vmc_bd.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50", {
	variants: {
		variant: {
			primary: "bg-gold text-paper hover:bg-gold-deep",
			dark: "bg-ink text-paper hover:bg-slate",
			ghost: "border border-line bg-paper text-ink hover:border-gold hover:text-gold-deep",
			quiet: "bg-mist text-ink hover:bg-line"
		},
		size: {
			md: "h-11 px-5 text-sm",
			lg: "h-12 px-6 text-base",
			sm: "h-10 px-4 text-sm"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, asChild, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
var nav = [
	{
		label: "Home",
		to: "/",
		hash: void 0
	},
	{
		label: "Menu",
		to: "/menu",
		hash: void 0
	},
	{
		label: "Packages",
		to: "/",
		hash: "packages"
	},
	{
		label: "Our Legacy",
		to: "/",
		hash: "legacy"
	},
	{
		label: "Coverage",
		to: "/",
		hash: "coverage"
	},
	{
		label: "Contact",
		to: "/",
		hash: "contact"
	}
];
function FacebookMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.4 3 11 4.4 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.3l.4-2.7h-2.7Z"
		})
	});
}
function WhatsAppMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M12.04 3C7.31 3 3.5 6.73 3.5 11.36c0 1.46.39 2.88 1.13 4.13L3.4 21l5.66-1.18a8.7 8.7 0 0 0 2.98.52h.01c4.73 0 8.54-3.73 8.54-8.36C20.59 6.73 16.77 3 12.04 3Zm4.95 11.83c-.2.58-1.18 1.1-1.64 1.17-.42.06-.96.09-1.55-.1-.36-.11-.82-.27-1.41-.52-2.48-1.07-4.1-3.57-4.22-3.74-.12-.17-1.01-1.34-1.01-2.56s.64-1.81.87-2.06c.22-.25.49-.31.65-.31h.47c.15 0 .35-.06.55.42.2.5.69 1.72.75 1.84.06.13.1.28.02.45-.08.17-.12.28-.24.43-.12.15-.25.33-.36.44-.12.12-.24.25-.1.48.14.23.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.17.6-.7.76-.94.16-.23.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.14 1.16Z"
		})
	});
}
function Logo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-10 place-items-center rounded-full bg-ink font-display text-lg text-gold",
			children: "H"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-display text-lg text-ink",
				children: "Hanif Food"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-xs tracking-widest text-slate uppercase",
				children: "& Caterers"
			})]
		})]
	});
}
function SiteFrame({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteDrawer, {})
		]
	});
}
function Navbar() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const quote = useQuote();
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-line/80 bg-paper/80 backdrop-blur-xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center gap-4 px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "ml-6 hidden items-center gap-1 lg:flex",
					"aria-label": "Primary",
					children: nav.map((item) => {
						const active = item.to === "/menu" ? pathname.startsWith("/menu") : item.hash ? false : pathname === "/";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							hash: item.hash,
							className: cn("rounded-full px-3 py-2 text-sm font-medium", active ? "text-ink" : "text-slate hover:text-gold-deep"),
							children: item.label
						}, item.label);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: brand.facebook,
							target: "_blank",
							rel: "noreferrer",
							className: "hidden h-10 items-center gap-2 rounded-full border border-line px-3 text-sm font-medium text-ink hover:border-gold hover:text-gold-deep sm:inline-flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacebookMark, { className: "size-4" }), "Facebook"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => quote.setOpen(true),
							className: "hidden h-10 items-center rounded-full bg-mist px-3 text-sm font-semibold text-ink sm:inline-flex",
							children: ["Quote", quote.items.length ? ` (${quote.items.length})` : ""]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							className: "quote-pulse px-3 sm:px-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/",
								hash: "packages",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sm:hidden",
									children: "Quote"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Get Instant Quote"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "grid size-11 place-items-center rounded-full border border-line lg:hidden",
							"aria-expanded": open,
							"aria-label": open ? "Close menu" : "Open menu",
							onClick: () => setOpen((v) => !v),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						})
					]
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-line bg-paper px-5 py-4 lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-1",
				children: [
					nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						hash: item.hash,
						className: "flex h-11 items-center rounded-xl px-3 text-base font-medium text-ink",
						children: item.label
					}, item.label)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: brand.facebook,
						target: "_blank",
						rel: "noreferrer",
						className: "flex h-11 items-center gap-2 rounded-xl px-3 text-base font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacebookMark, { className: "size-4" }), "Facebook page"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						hash: "packages",
						className: "mt-2 inline-flex h-12 items-center justify-center rounded-full bg-gold font-semibold text-paper",
						children: "Get Instant Quote"
					})
				]
			})
		}) : null]
	});
}
function Footer() {
	const fullAddress = `${brand.address.line}, ${brand.address.city}, ${brand.address.region}, ${brand.address.country} (${brand.address.postal})`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		id: "contact",
		className: "border-t border-line bg-alabaster",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl text-ink",
							children: "Hanif Food & Caterers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 max-w-md text-sm text-slate",
							children: [
								"Led by ",
								brand.owner,
								". Wedding and event catering from Laloo Khait, served across Karachi."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm text-ink",
							children: fullAddress
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-slate uppercase",
					children: "Call"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-2",
					children: [brand.phones.map((phone) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${phone.tel}`,
						className: "text-sm font-semibold text-ink hover:text-gold-deep",
						children: phone.display
					}, phone.tel)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `mailto:${brand.email}`,
						className: "text-sm text-slate hover:text-gold-deep",
						children: brand.email
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-slate uppercase",
						children: "Visit"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: brand.facebook,
						target: "_blank",
						rel: "noreferrer",
						className: "mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-gold-deep",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacebookMark, { className: "size-4" }), "Official Facebook page"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-slate",
						children: brand.tagline
					})
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-line py-4 text-center text-xs text-slate",
			children: "Hanif Food & Caterers · Karachi"
		})]
	});
}
function WhatsAppFloat() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: whatsappLink("Assalam o Alaikum Hanif Food & Caterers, I would like to book a catering quote."),
		target: "_blank",
		rel: "noreferrer",
		"aria-label": "WhatsApp Hanif Food & Caterers",
		className: "fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-ink text-paper shadow-lift hover:bg-gold",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppMark, { className: "size-7" })
	});
}
function QuoteDrawer() {
	const quote = useQuote();
	(0, import_react.useEffect)(() => {
		if (!quote.open) return;
		const onKey = (event) => {
			if (event.key === "Escape") quote.setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [quote]);
	const text = quote.items.length === 0 ? "Assalam o Alaikum Hanif Food & Caterers, I would like to plan a menu. Please share a quote." : [
		"Assalam o Alaikum Hanif Food & Caterers,",
		"",
		"Please quote these dishes for my event:",
		...quote.items.map((item) => `• ${item.name}`),
		"",
		"Kindly share availability."
	].join("\n");
	if (!quote.open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Close quote",
			className: "absolute inset-0 bg-ink/40",
			onClick: () => quote.setOpen(false)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-paper shadow-lift",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-line px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl",
						children: "Event quote"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-slate",
						children: [
							quote.items.length,
							" dish",
							quote.items.length === 1 ? "" : "es"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => quote.setOpen(false),
						className: "grid size-11 place-items-center rounded-full border border-line",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex-1 space-y-3 overflow-y-auto px-5 py-5",
					children: quote.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-slate",
						children: "Add dishes from the menu. They stay on this device until you send them."
					}) : quote.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 rounded-2xl bg-mist px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-medium",
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => quote.remove(item.id),
							className: "text-xs font-semibold text-slate hover:text-gold-deep",
							children: "Remove"
						})]
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 border-t border-line p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: whatsappLink(text),
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex h-12 items-center justify-center rounded-full bg-gold text-sm font-semibold text-paper hover:bg-gold-deep",
						children: "Send list on WhatsApp"
					}), quote.items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: quote.clear,
						className: "h-11 text-sm font-medium text-slate",
						children: "Clear list"
					}) : null]
				})
			]
		})]
	});
}
var styles_default = "/assets/styles-Gc0jBQcI.css";
var Route$3 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Hanif Food & Caterers | Wedding Catering in Karachi" },
			{
				name: "description",
				content: "Hanif Food & Caterers, led by Atif Hanif, plates Baraat, Valima, Nikah, and Mehndi across Karachi. Laloo Khait, Liaquatabad. Call +92 333 2187562."
			},
			{
				name: "theme-color",
				content: "#0F172A"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:opsz,wght@5..120,500;600;700&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "bg-paper text-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
var $$splitComponentImporter$1 = () => import("./routes-BXuHwOFL.mjs");
var Route$2 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Hanif Food & Caterers | Wedding Catering in Karachi" }, {
		name: "description",
		content: "Premier Karachi wedding caterer. Baraat, Valima, Nikah, Mehndi, and private events for 225 to 1,000+ guests. Atif Hanif, Laloo Khait, Liaquatabad."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./menu-BfNWnjVj.mjs");
var Route$1 = createFileRoute("/menu")({
	validateSearch: (search) => ({ cat: parseCat(search.cat) }),
	head: () => ({ meta: [{ title: "Catering Menu | Hanif Food & Caterers" }, {
		name: "description",
		content: "Karachi wedding menu from Hanif Food & Caterers: qorma, raseely biryani, live BBQ, Lahori fish, mithai, jalebi, and chai stations."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async ({ request }) => {
	const origin = new URL(request.url).origin;
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
		"/",
		"/menu",
		...categories.filter((c) => c.id !== "all").map((c) => `/menu?cat=${c.id}`)
	].map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n")}
</urlset>`;
	return new Response(body, { headers: {
		"Content-Type": "application/xml; charset=utf-8",
		"Cache-Control": "public, max-age=3600"
	} });
} } } });
var rootRouteChildren = {
	IndexRoute: Route$2.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$3
	}),
	MenuRoute: Route$1.update({
		id: "/menu",
		path: "/menu",
		getParentRoute: () => Route$3
	}),
	SitemapDotxmlRoute: Route.update({
		id: "/sitemap.xml",
		path: "/sitemap.xml",
		getParentRoute: () => Route$3
	})
};
var routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { whatsappLink as _, brand as a, cn as c, highlights as d, quoteMessage as f, useQuote as g, tiers as h, areas as i, dishes as l, services as m, Route$1 as n, categories as o, reviews as p, Button as r, categoryLabel as s, router_exports as t, eventTypes as u };
