import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { categories, categoryLabel, dishes, type MenuCat } from "@/data/cateringData";
import { useQuote } from "@/components/site/quote";
import { cn } from "@/lib/utils";

type Props = {
  cat: MenuCat;
  onCat: (cat: MenuCat) => void;
  limit?: number;
};

export function MenuBrowser({ cat, onCat, limit }: Props) {
  const reduce = useReducedMotion();
  const quote = useQuote();
  const filtered = cat === "all" ? dishes : dishes.filter((d) => d.category === cat);
  const visible = typeof limit === "number" ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      <div
        className="flex gap-2 overflow-x-auto pb-2"
        role="tablist"
        aria-label="Menu categories"
      >
        {categories.map((category) => {
          const active = category.id === cat;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onCat(category.id)}
              className={cn(
                "h-11 shrink-0 rounded-full px-4 text-sm font-medium transition-colors",
                active ? "bg-ink text-paper" : "bg-mist text-slate hover:text-gold-deep",
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <motion.ul
        key={`${cat}-${limit ?? "all"}`}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((dish) => {
          const added = quote.has(dish.id);
          return (
            <li
              key={dish.id}
              className="flex flex-col overflow-hidden rounded-card border border-line bg-paper shadow-sm"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <img
                  src={dish.image}
                  alt={dish.imageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium text-slate">
                  {categoryLabel(dish.category)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl leading-tight text-ink">{dish.name}</h3>
                <p className="mt-2 text-sm text-slate">{dish.blurb}</p>
                {dish.served ? (
                  <p className="mt-3 text-xs font-medium tracking-wide text-gold-deep uppercase">
                    {dish.served}
                  </p>
                ) : null}
                <button
                  type="button"
                  onClick={() => quote.add({ id: dish.id, name: dish.name })}
                  disabled={added}
                  className={cn(
                    "mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold",
                    added
                      ? "bg-mist text-ink"
                      : "bg-ink text-paper hover:bg-gold hover:text-paper",
                  )}
                >
                  {added ? <Check className="size-4" /> : <Plus className="size-4" />}
                  {added ? "Added to quote" : "Add to Event Quote"}
                </button>
              </div>
            </li>
          );
        })}
      </motion.ul>

      {typeof limit === "number" && filtered.length > visible.length ? (
        <div className="mt-8 flex justify-center">
          <Link
            to="/menu"
            search={{ cat }}
            className="inline-flex h-11 items-center rounded-full border border-line px-5 text-sm font-semibold text-ink hover:border-gold hover:text-gold-deep"
          >
            See all {filtered.length} in this menu
          </Link>
        </div>
      ) : null}
    </div>
  );
}
