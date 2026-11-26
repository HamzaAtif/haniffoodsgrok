import { J as require_jsx_runtime, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route$1 } from "./router-D-Vmc_bd.mjs";
import { t as MenuBrowser } from "./menu-browser-CsPyOzNo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/menu-BfNWnjVj.js
var import_jsx_runtime = require_jsx_runtime();
function MenuPage() {
	const { cat } = Route$1.useSearch();
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-5 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase",
				children: "Menu"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-5xl text-ink",
				children: "The catering menu"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-slate",
				children: "Filter by course. Add plates to an event quote, then send the list to Atif Hanif on WhatsApp. Categories stay in the address bar, so a link like Curries can be shared."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuBrowser, {
					cat,
					onCat: (next) => {
						navigate({
							to: "/menu",
							search: { cat: next }
						});
					}
				})
			})
		]
	});
}
//#endregion
export { MenuPage as component };
