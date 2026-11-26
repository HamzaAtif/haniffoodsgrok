import { J as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Plus, s as Check } from "../_libs/lucide-react.mjs";
import { c as cn, g as useQuote, l as dishes, o as categories, s as categoryLabel } from "./router-D-Vmc_bd.mjs";
import { i as motion, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/menu-browser-CsPyOzNo.js
var import_jsx_runtime = require_jsx_runtime();
function MenuBrowser({ cat, onCat, limit }) {
	const reduce = useReducedMotion();
	const quote = useQuote();
	const filtered = cat === "all" ? dishes : dishes.filter((d) => d.category === cat);
	const visible = typeof limit === "number" ? filtered.slice(0, limit) : filtered;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex gap-2 overflow-x-auto pb-2",
			role: "tablist",
			"aria-label": "Menu categories",
			children: categories.map((category) => {
				const active = category.id === cat;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": active,
					onClick: () => onCat(category.id),
					className: cn("h-11 shrink-0 rounded-full px-4 text-sm font-medium transition-colors", active ? "bg-ink text-paper" : "bg-mist text-slate hover:text-gold-deep"),
					children: category.label
				}, category.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.ul, {
			initial: reduce ? false : {
				opacity: 0,
				y: 10
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: {
				duration: .35,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			className: "mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
			children: visible.map((dish) => {
				const added = quote.has(dish.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-col overflow-hidden rounded-card border border-line bg-paper shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[4/3] overflow-hidden bg-mist",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: dish.image,
							alt: dish.imageAlt,
							className: "h-full w-full object-cover",
							loading: "lazy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-3 left-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium text-slate",
							children: categoryLabel(dish.category)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl leading-tight text-ink",
								children: dish.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-slate",
								children: dish.blurb
							}),
							dish.served ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs font-medium tracking-wide text-gold-deep uppercase",
								children: dish.served
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => quote.add({
									id: dish.id,
									name: dish.name
								}),
								disabled: added,
								className: cn("mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold", added ? "bg-mist text-ink" : "bg-ink text-paper hover:bg-gold hover:text-paper"),
								children: [added ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), added ? "Added to quote" : "Add to Event Quote"]
							})
						]
					})]
				}, dish.id);
			})
		}, `${cat}-${limit ?? "all"}`),
		typeof limit === "number" && filtered.length > visible.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 flex justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/menu",
				search: { cat },
				className: "inline-flex h-11 items-center rounded-full border border-line px-5 text-sm font-semibold text-ink hover:border-gold hover:text-gold-deep",
				children: [
					"See all ",
					filtered.length,
					" in this menu"
				]
			})
		}) : null
	] });
}
//#endregion
export { MenuBrowser as t };
