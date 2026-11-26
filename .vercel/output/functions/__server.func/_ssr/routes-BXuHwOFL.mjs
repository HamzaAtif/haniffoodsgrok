import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { J as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as ArrowUpRight, o as MapPin, r as Star } from "../_libs/lucide-react.mjs";
import { _ as whatsappLink, a as brand, c as cn, d as highlights, f as quoteMessage, g as useQuote, h as tiers, i as areas, m as services, p as reviews, r as Button, u as eventTypes } from "./router-D-Vmc_bd.mjs";
import { i as motion, n as useTransform, r as useScroll, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
import { t as MenuBrowser } from "./menu-browser-CsPyOzNo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BXuHwOFL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MIN = 225;
var MAX = 1e3;
function Estimator() {
	const quote = useQuote();
	const [eventId, setEventId] = (0, import_react.useState)("baraat");
	const [tierId, setTierId] = (0, import_react.useState)("royal");
	const [guests, setGuests] = (0, import_react.useState)(450);
	const [note, setNote] = (0, import_react.useState)("");
	const event = eventTypes.find((item) => item.id === eventId) ?? eventTypes[0];
	const tier = tiers.find((item) => item.id === tierId) ?? tiers[1];
	const guestsLabel = guests >= MAX ? "1,000+" : String(guests);
	const message = (0, import_react.useMemo)(() => quoteMessage({
		eventLabel: event.label,
		guestsLabel,
		tierLabel: tier.label,
		tierDetail: tier.detail,
		dishes: quote.items.map((item) => item.name),
		note
	}), [
		event.label,
		guestsLabel,
		tier,
		quote.items,
		note
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-8 lg:grid-cols-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6 lg:col-span-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-semibold text-ink",
					children: "Event type"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-2 sm:grid-cols-2",
					children: eventTypes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setEventId(item.id),
						className: cn("h-12 rounded-2xl border px-4 text-left text-sm font-medium", eventId === item.id ? "border-gold bg-paper text-ink" : "border-line bg-alabaster text-slate hover:border-slate"),
						children: item.label
					}, item.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "guest-count",
							className: "text-sm font-semibold text-ink",
							children: "Guest count"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl text-ink tabular-nums",
							children: guestsLabel
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "guest-count",
						type: "range",
						min: MIN,
						max: MAX,
						step: 25,
						value: guests,
						onChange: (event) => setGuests(Number(event.target.value)),
						className: "mt-4 w-full accent-gold"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 flex justify-between text-xs text-slate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "225" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1,000+" })]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-semibold text-ink",
					children: "Menu tier"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-3",
					children: tiers.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTierId(item.id),
						className: cn("rounded-2xl border p-4 text-left", tierId === item.id ? "border-gold bg-paper" : "border-line bg-alabaster"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xl text-ink",
							children: item.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-slate",
							children: item.detail
						})]
					}, item.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm font-semibold text-ink",
					children: ["Anything the kitchen should know", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: note,
						onChange: (event) => setNote(event.target.value),
						rows: 3,
						placeholder: "Date, hall name, spice level, a dish you cannot skip",
						className: "mt-2 w-full resize-y rounded-2xl border border-line bg-paper px-4 py-3 text-sm font-normal text-ink placeholder:text-slate"
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "lg:col-span-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-card border border-line bg-ink p-6 text-paper",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-gold uppercase",
						children: "Your inquiry"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "mt-3 text-3xl text-paper",
						children: [event.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 block text-lg text-line",
							children: [
								guestsLabel,
								" guests · ",
								tier.label
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-line",
						children: tier.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-paper",
						children: quote.items.length ? `${quote.items.length} dish${quote.items.length === 1 ? "" : "es"} pinned from the menu.` : "No dishes pinned yet — the tier still goes through."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: whatsappLink(message),
						target: "_blank",
						rel: "noreferrer",
						className: "mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-gold text-sm font-semibold text-paper hover:bg-gold-deep",
						children: "Send this quote on WhatsApp"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-xs text-line",
						children: "Opens a chat with +92 333 2187562"
					})
				]
			})
		})]
	});
}
function Reveal({ children, className }) {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className,
		initial: reduce ? false : {
			opacity: 0,
			y: 22
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-80px"
		},
		transition: {
			duration: .55,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		children
	});
}
function CountUp({ to, decimals = 0, suffix = "", prefix = "" }) {
	const ref = (0, import_react.useRef)(null);
	const [value, setValue] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		let frame = 0;
		let started = false;
		const begin = () => {
			if (started) return;
			started = true;
			if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
				setValue(to);
				return;
			}
			const start = performance.now();
			const tick = (now) => {
				const t = Math.min(1, (now - start) / 1100);
				const eased = 1 - (1 - t) ** 3;
				setValue(to * eased);
				if (t < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		};
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) begin();
		}, { threshold: .2 });
		observer.observe(el);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [to]);
	const text = decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString("en-US");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		className: "tabular-nums",
		children: [
			prefix,
			text,
			suffix
		]
	});
}
function HomePage() {
	const [cat, setCat] = (0, import_react.useState)("all");
	const reduce = useReducedMotion();
	const heroRef = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ["start start", "end start"]
	});
	const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			dangerouslySetInnerHTML: { __html: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "FoodEstablishment",
				name: brand.name,
				servesCuisine: "Pakistani",
				email: brand.email,
				telephone: brand.phones.map((p) => p.tel),
				founder: brand.owner,
				address: {
					"@type": "PostalAddress",
					streetAddress: brand.address.line,
					addressLocality: brand.address.city,
					addressRegion: brand.address.region,
					postalCode: brand.address.postal,
					addressCountry: "PK"
				},
				sameAs: [brand.facebook],
				areaServed: "Karachi"
			}) }
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			ref: heroRef,
			className: "relative bg-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:py-20 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "inline-flex items-center gap-2 rounded-full border border-line bg-alabaster px-3 py-1 text-xs font-semibold tracking-wide text-slate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-3.5 fill-gold text-gold" }), "Trusted by 5,000+ families in Karachi"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-5 text-5xl leading-tight text-ink md:text-6xl",
						children: "Wedding feasts, plated for the whole hall."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 max-w-xl text-lg text-slate",
						children: [
							brand.tagline,
							". ",
							brand.owner,
							" and Hanif Food & Caterers run Baraat, Valima, Nikah, Mehndi, and private tables across Karachi — from 225 guests to a full thousand."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/menu",
								search: { cat: "all" },
								children: "Explore Catering Menu"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							variant: "ghost",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								hash: "packages",
								children: "Book Your Event"
							})
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative pb-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						style: { y },
						className: "overflow-hidden rounded-card border border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/pex-banquet.jpg",
							alt: "Formal reception room with white linen and warm light",
							className: "aspect-[16/11] w-full object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/rice.jpg",
						alt: "Saffron biryani in a brass pot",
						className: "absolute bottom-0 left-4 w-36 rounded-card border-4 border-paper object-cover shadow-lift sm:w-48"
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-mist",
			"aria-label": "Impact",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-px px-5 py-8 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						k: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, {
							to: 5e3,
							suffix: "+"
						}),
						v: "Families served"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						k: "225 – 1,000+",
						v: "Guests per event"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						k: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, {
							to: 100,
							suffix: "%"
						}),
						v: "Karachi & nearby coverage"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						k: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, {
							to: 4.9,
							decimals: 1,
							suffix: "★"
						}),
						v: "Client satisfaction"
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-20",
			id: "menu-preview",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-gold-deep uppercase",
						children: "The menu"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-4xl text-ink",
						children: "What the halls actually ate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-slate",
						children: "Dishes taken from public Hanif event menus — Roop, Sky Deck, Taj, Emerald, Sheraton, Grand Marquee — plus the Karachi wedding plates families still request by name."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/menu",
					search: { cat },
					className: "text-sm font-semibold text-ink hover:text-gold-deep",
					children: "Full menu"
				})]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuBrowser, {
					cat,
					onCat: setCat,
					limit: 6
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-alabaster py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-gold-deep uppercase",
					children: "Occasions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-4xl",
					children: "Four ways the kitchen shows up"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-5 md:grid-cols-2",
					children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
						whileHover: reduce ? void 0 : { y: -6 },
						transition: { duration: .2 },
						className: "overflow-hidden rounded-card border border-line bg-paper",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: service.image,
							alt: service.imageAlt,
							className: "aspect-[16/9] w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-2xl",
								children: service.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-slate",
								children: service.copy
							})]
						})]
					}, service.id))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "packages",
			className: "mx-auto max-w-6xl px-5 py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-gold-deep uppercase",
					children: "Packages"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 max-w-2xl text-4xl",
					children: "Build the inquiry. Send it before the hall date slips."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 max-w-2xl text-slate",
					children: [
						"Pick the occasion, the headcount, and a tier. WhatsApp opens with the message already written for ",
						brand.phones[0].display,
						". This is a request, not a fixed rate card."
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Estimator, {})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "legacy",
			className: "bg-ink py-20 text-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-gold uppercase",
						children: "Our legacy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-4xl text-paper",
						children: "A Liaquatabad kitchen with a city-sized table."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-line",
						children: [
							brand.owner,
							" runs Hanif Food & Caterers from ",
							brand.address.line,
							". The work is full-service wedding and event catering: the pots, the breads, the grill, the sweet, and the people who keep a 700-guest line moving."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 font-display text-2xl text-gold",
						children: brand.tagline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-line",
						children: "More than 5,000 families across Karachi and nearby areas. Guest counts they publish run from 225 at Taj Marquee to 850 at The Grand Marquee, Cantt."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3",
					children: highlights.slice(0, 4).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-card border border-slate/40 bg-ink p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold tracking-widest text-gold uppercase",
								children: [
									item.guests,
									" guests · ",
									item.kind
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-xl text-paper",
								children: item.place
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-line",
								children: item.menu
							})
						]
					}, item.place))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "coverage",
			className: "mx-auto max-w-6xl px-5 py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-gold-deep uppercase",
						children: "Coverage"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-4xl",
						children: "Karachi, and the halls just past it"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex items-start gap-2 text-slate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 size-4 shrink-0 text-gold" }), brand.coverage]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 flex flex-wrap gap-2",
					children: areas.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-full border border-line bg-mist px-4 py-2 text-sm font-medium text-ink",
						children: area
					}, area))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-14 grid items-start gap-8 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-3xl",
							children: "Live from our Facebook community"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-slate",
							children: "Recent plates, in their own captions. The page embed below follows the official feed when Facebook allows it."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 grid gap-4",
							children: [highlights.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-line p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-semibold text-ink",
									children: [
										item.guests,
										" persons ",
										item.kind,
										" · ",
										item.place
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-slate",
									children: item.menu
								})]
							}, `${item.place}-${item.kind}`)), reviews.map((review) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
								className: "rounded-2xl bg-mist p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display text-2xl text-ink",
									children: [
										"“",
										review.quote,
										"”"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
									className: "mt-3 text-sm text-slate",
									children: [review.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block",
										children: review.context
									})]
								})]
							}, review.name))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "mt-6",
							variant: "dark",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: brand.facebook,
								target: "_blank",
								rel: "noreferrer",
								children: ["Visit Official Facebook Page", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })]
							})
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-card border border-line bg-mist",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							title: "Hanif Food & Caterers Facebook page",
							src: brand.facebookEmbed,
							className: "h-96 w-full bg-paper",
							loading: "lazy",
							allow: "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
						})
					})]
				})
			]
		})
	] });
}
function Stat({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-2 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-4xl text-ink",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-slate",
			children: v
		})]
	});
}
var SplitComponent = HomePage;
//#endregion
export { SplitComponent as component };
