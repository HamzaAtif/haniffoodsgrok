import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { brand, whatsappLink } from "@/data/cateringData";
import { useQuote } from "@/components/site/quote";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Home", to: "/", hash: undefined },
  { label: "Menu", to: "/menu", hash: undefined },
  { label: "Packages", to: "/", hash: "packages" },
  { label: "Our Legacy", to: "/", hash: "legacy" },
  { label: "Coverage", to: "/", hash: "coverage" },
  { label: "Contact", to: "/", hash: "contact" },
] as const;

function FacebookMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.4 3 11 4.4 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.3l.4-2.7h-2.7Z"
      />
    </svg>
  );
}

function WhatsAppMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M12.04 3C7.31 3 3.5 6.73 3.5 11.36c0 1.46.39 2.88 1.13 4.13L3.4 21l5.66-1.18a8.7 8.7 0 0 0 2.98.52h.01c4.73 0 8.54-3.73 8.54-8.36C20.59 6.73 16.77 3 12.04 3Zm4.95 11.83c-.2.58-1.18 1.1-1.64 1.17-.42.06-.96.09-1.55-.1-.36-.11-.82-.27-1.41-.52-2.48-1.07-4.1-3.57-4.22-3.74-.12-.17-1.01-1.34-1.01-2.56s.64-1.81.87-2.06c.22-.25.49-.31.65-.31h.47c.15 0 .35-.06.55.42.2.5.69 1.72.75 1.84.06.13.1.28.02.45-.08.17-.12.28-.24.43-.12.15-.25.33-.36.44-.12.12-.24.25-.1.48.14.23.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.17.6-.7.76-.94.16-.23.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.14 1.16Z"
      />
    </svg>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-full bg-ink font-display text-lg text-gold">
        H
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg text-ink">Hanif Food</span>
        <span className="block text-xs tracking-widest text-slate uppercase">& Caterers</span>
      </span>
    </Link>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <QuoteDrawer />
    </div>
  );
}

function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const quote = useQuote();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">
        <Logo />
        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active =
              item.to === "/menu" ? pathname.startsWith("/menu") : item.hash ? false : pathname === "/";
            return (
              <Link
                key={item.label}
                to={item.to}
                hash={item.hash}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium",
                  active ? "text-ink" : "text-slate hover:text-gold-deep",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a
            href={brand.facebook}
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center gap-2 rounded-full border border-line px-3 text-sm font-medium text-ink hover:border-gold hover:text-gold-deep sm:inline-flex"
          >
            <FacebookMark className="size-4" />
            Facebook
          </a>
          <button
            type="button"
            onClick={() => quote.setOpen(true)}
            className="hidden h-10 items-center rounded-full bg-mist px-3 text-sm font-semibold text-ink sm:inline-flex"
          >
            Quote{quote.items.length ? ` (${quote.items.length})` : ""}
          </button>
          <Button asChild size="sm" className="quote-pulse px-3 sm:px-4">
            <Link to="/" hash="packages">
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">Get Instant Quote</span>
            </Link>
          </Button>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-line bg-paper px-5 py-4 lg:hidden">
          <div className="grid gap-1">
            {nav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                hash={item.hash}
                className="flex h-11 items-center rounded-xl px-3 text-base font-medium text-ink"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={brand.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 items-center gap-2 rounded-xl px-3 text-base font-medium"
            >
              <FacebookMark className="size-4" />
              Facebook page
            </a>
            <Link
              to="/"
              hash="packages"
              className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-gold font-semibold text-paper"
            >
              Get Instant Quote
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Footer() {
  const fullAddress = `${brand.address.line}, ${brand.address.city}, ${brand.address.region}, ${brand.address.country} (${brand.address.postal})`;
  return (
    <footer id="contact" className="border-t border-line bg-alabaster">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl text-ink">Hanif Food & Caterers</p>
          <p className="mt-3 max-w-md text-sm text-slate">
            Led by {brand.owner}. Wedding and event catering from Laloo Khait, served across Karachi.
          </p>
          <p className="mt-4 text-sm text-ink">{fullAddress}</p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-widest text-slate uppercase">Call</p>
          <div className="mt-3 grid gap-2">
            {brand.phones.map((phone) => (
              <a key={phone.tel} href={`tel:${phone.tel}`} className="text-sm font-semibold text-ink hover:text-gold-deep">
                {phone.display}
              </a>
            ))}
            <a href={`mailto:${brand.email}`} className="text-sm text-slate hover:text-gold-deep">
              {brand.email}
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-widest text-slate uppercase">Visit</p>
          <a
            href={brand.facebook}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-gold-deep"
          >
            <FacebookMark className="size-4" />
            Official Facebook page
          </a>
          <p className="mt-4 text-sm text-slate">{brand.tagline}</p>
        </div>
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-slate">
        Hanif Food & Caterers · Karachi
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Assalam o Alaikum Hanif Food & Caterers, I would like to book a catering quote.")}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp Hanif Food & Caterers"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-ink text-paper shadow-lift hover:bg-gold"
    >
      <WhatsAppMark className="size-7" />
    </a>
  );
}

function QuoteDrawer() {
  const quote = useQuote();

  useEffect(() => {
    if (!quote.open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") quote.setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quote]);

  const text =
    quote.items.length === 0
      ? "Assalam o Alaikum Hanif Food & Caterers, I would like to plan a menu. Please share a quote."
      : [
          "Assalam o Alaikum Hanif Food & Caterers,",
          "",
          "Please quote these dishes for my event:",
          ...quote.items.map((item) => `• ${item.name}`),
          "",
          "Kindly share availability.",
        ].join("\n");

  if (!quote.open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close quote"
        className="absolute inset-0 bg-ink/40"
        onClick={() => quote.setOpen(false)}
      />
      <aside className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-paper shadow-lift">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="font-display text-2xl">Event quote</p>
            <p className="text-sm text-slate">{quote.items.length} dish{quote.items.length === 1 ? "" : "es"}</p>
          </div>
          <button
            type="button"
            onClick={() => quote.setOpen(false)}
            className="grid size-11 place-items-center rounded-full border border-line"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>
        <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
          {quote.items.length === 0 ? (
            <li className="text-sm text-slate">
              Add dishes from the menu. They stay on this device until you send them.
            </li>
          ) : (
            quote.items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 rounded-2xl bg-mist px-4 py-3">
                <span className="text-sm font-medium">{item.name}</span>
                <button
                  type="button"
                  onClick={() => quote.remove(item.id)}
                  className="text-xs font-semibold text-slate hover:text-gold-deep"
                >
                  Remove
                </button>
              </li>
            ))
          )}
        </ul>
        <div className="grid gap-2 border-t border-line p-5">
          <a
            href={whatsappLink(text)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-gold text-sm font-semibold text-paper hover:bg-gold-deep"
          >
            Send list on WhatsApp
          </a>
          {quote.items.length ? (
            <button type="button" onClick={quote.clear} className="h-11 text-sm font-medium text-slate">
              Clear list
            </button>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
