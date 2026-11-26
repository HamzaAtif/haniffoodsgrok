import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { MenuBrowser } from "@/components/site/menu-browser";
import { parseCat, type MenuCat } from "@/data/cateringData";

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): { cat: MenuCat } => ({
    cat: parseCat(search.cat),
  }),
  head: () => ({
    meta: [
      { title: "Catering Menu | Hanif Food & Caterers" },
      {
        name: "description",
        content:
          "Karachi wedding menu from Hanif Food & Caterers: qorma, raseely biryani, live BBQ, Lahori fish, mithai, jalebi, and chai stations.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { cat } = Route.useSearch();
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">Menu</p>
      <h1 className="mt-2 text-5xl text-ink">The catering menu</h1>
      <p className="mt-3 max-w-2xl text-slate">
        Filter by course. Add plates to an event quote, then send the list to Atif Hanif on WhatsApp.
        Categories stay in the address bar, so a link like Curries can be shared.
      </p>
      <div className="mt-8">
        <MenuBrowser
          cat={cat}
          onCat={(next) => {
            void navigate({ to: "/menu", search: { cat: next } });
          }}
        />
      </div>
    </div>
  );
}
