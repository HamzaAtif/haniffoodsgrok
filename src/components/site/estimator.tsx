import { useMemo, useState } from "react";
import {
  eventTypes,
  quoteMessage,
  tiers,
  whatsappLink,
  type EventTypeId,
  type TierId,
} from "@/data/cateringData";
import { useQuote } from "@/components/site/quote";
import { cn } from "@/lib/utils";

const MIN = 225;
const MAX = 1000;

export function Estimator() {
  const quote = useQuote();
  const [eventId, setEventId] = useState<EventTypeId>("baraat");
  const [tierId, setTierId] = useState<TierId>("royal");
  const [guests, setGuests] = useState(450);
  const [note, setNote] = useState("");

  const event = eventTypes.find((item) => item.id === eventId) ?? eventTypes[0];
  const tier = tiers.find((item) => item.id === tierId) ?? tiers[1];
  const guestsLabel = guests >= MAX ? "1,000+" : String(guests);

  const message = useMemo(
    () =>
      quoteMessage({
        eventLabel: event.label,
        guestsLabel,
        tierLabel: tier.label,
        tierDetail: tier.detail,
        dishes: quote.items.map((item) => item.name),
        note,
      }),
    [event.label, guestsLabel, tier, quote.items, note],
  );

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="space-y-6 lg:col-span-3">
        <fieldset>
          <legend className="text-sm font-semibold text-ink">Event type</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {eventTypes.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setEventId(item.id)}
                className={cn(
                  "h-12 rounded-2xl border px-4 text-left text-sm font-medium",
                  eventId === item.id
                    ? "border-gold bg-paper text-ink"
                    : "border-line bg-alabaster text-slate hover:border-slate",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-end justify-between gap-4">
            <label htmlFor="guest-count" className="text-sm font-semibold text-ink">
              Guest count
            </label>
            <p className="font-display text-3xl text-ink tabular-nums">{guestsLabel}</p>
          </div>
          <input
            id="guest-count"
            type="range"
            min={MIN}
            max={MAX}
            step={25}
            value={guests}
            onChange={(event) => setGuests(Number(event.target.value))}
            className="mt-4 w-full accent-gold"
          />
          <div className="mt-1 flex justify-between text-xs text-slate">
            <span>225</span>
            <span>1,000+</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-ink">Menu tier</legend>
          <div className="mt-3 grid gap-3">
            {tiers.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTierId(item.id)}
                className={cn(
                  "rounded-2xl border p-4 text-left",
                  tierId === item.id ? "border-gold bg-paper" : "border-line bg-alabaster",
                )}
              >
                <span className="font-display text-xl text-ink">{item.label}</span>
                <span className="mt-1 block text-sm text-slate">{item.detail}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block text-sm font-semibold text-ink">
          Anything the kitchen should know
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            placeholder="Date, hall name, spice level, a dish you cannot skip"
            className="mt-2 w-full resize-y rounded-2xl border border-line bg-paper px-4 py-3 text-sm font-normal text-ink placeholder:text-slate"
          />
        </label>
      </div>

      <aside className="lg:col-span-2">
        <div className="rounded-card border border-line bg-ink p-6 text-paper">
          <p className="text-xs font-semibold tracking-widest text-gold uppercase">
            Your inquiry
          </p>
          <h3 className="mt-3 text-3xl text-paper">
            {event.label}
            <span className="mt-1 block text-lg text-line">{guestsLabel} guests · {tier.label}</span>
          </h3>
          <p className="mt-4 text-sm text-line">{tier.detail}</p>
          <p className="mt-4 text-sm text-paper">
            {quote.items.length
              ? `${quote.items.length} dish${quote.items.length === 1 ? "" : "es"} pinned from the menu.`
              : "No dishes pinned yet — the tier still goes through."}
          </p>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-gold text-sm font-semibold text-paper hover:bg-gold-deep"
          >
            Send this quote on WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-line">Opens a chat with +92 333 2187562</p>
        </div>
      </aside>
    </div>
  );
}
