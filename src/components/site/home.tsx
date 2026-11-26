import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MenuBrowser } from "@/components/site/menu-browser";
import { Estimator } from "@/components/site/estimator";
import {
  areas,
  brand,
  highlights,
  reviews,
  services,
  type MenuCat,
} from "@/data/cateringData";
import { Button } from "@/components/ui/button";

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function CountUp({
  to,
  decimals = 0,
  suffix = "",
  prefix = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let started = false;

    const begin = () => {
      if (started) return;
      started = true;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setValue(to);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1100);
        const eased = 1 - (1 - t) ** 3;
        setValue(to * eased);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) begin();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  const text = decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString("en-US");
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

export function HomePage() {
  const [cat, setCat] = useState<MenuCat>("all");
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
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
              addressCountry: "PK",
            },
            sameAs: [brand.facebook],
            areaServed: "Karachi",
          }),
        }}
      />

      <section ref={heroRef} className="relative bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-alabaster px-3 py-1 text-xs font-semibold tracking-wide text-slate">
              <Star className="size-3.5 fill-gold text-gold" />
              Trusted by 5,000+ families in Karachi
            </p>
            <h1 className="mt-5 text-5xl leading-tight text-ink md:text-6xl">
              Wedding feasts, plated for the whole hall.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate">
              {brand.tagline}. {brand.owner} and Hanif Food & Caterers run Baraat, Valima, Nikah,
              Mehndi, and private tables across Karachi — from 225 guests to a full thousand.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/menu" search={{ cat: "all" }}>
                  Explore Catering Menu
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link to="/" hash="packages">
                  Book Your Event
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative pb-10">
            <motion.div style={{ y }} className="overflow-hidden rounded-card border border-line">
              <img
                src="/images/pex-banquet.jpg"
                alt="Formal reception room with white linen and warm light"
                className="aspect-[16/11] w-full object-cover"
              />
            </motion.div>
            <img
              src="/images/rice.jpg"
              alt="Saffron biryani in a brass pot"
              className="absolute bottom-0 left-4 w-36 rounded-card border-4 border-paper object-cover shadow-lift sm:w-48"
            />
          </div>
        </div>
      </section>

      <section className="bg-mist" aria-label="Impact">
        <div className="mx-auto grid max-w-6xl gap-px px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <Stat k={<CountUp to={5000} suffix="+" />} v="Families served" />
          <Stat k="225 – 1,000+" v="Guests per event" />
          <Stat k={<CountUp to={100} suffix="%" />} v="Karachi & nearby coverage" />
          <Stat k={<CountUp to={4.9} decimals={1} suffix="★" />} v="Client satisfaction" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20" id="menu-preview">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold-deep uppercase">The menu</p>
              <h2 className="mt-2 text-4xl text-ink">What the halls actually ate</h2>
              <p className="mt-3 max-w-2xl text-slate">
                Dishes taken from public Hanif event menus — Roop, Sky Deck, Taj, Emerald, Sheraton,
                Grand Marquee — plus the Karachi wedding plates families still request by name.
              </p>
            </div>
            <Link to="/menu" search={{ cat }} className="text-sm font-semibold text-ink hover:text-gold-deep">
              Full menu
            </Link>
          </div>
        </Reveal>
        <div className="mt-8">
          <MenuBrowser cat={cat} onCat={setCat} limit={6} />
        </div>
      </section>

      <section className="bg-alabaster py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest text-gold-deep uppercase">Occasions</p>
            <h2 className="mt-2 text-4xl">Four ways the kitchen shows up</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <motion.article
                key={service.id}
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden rounded-card border border-line bg-paper"
              >
                <img src={service.image} alt={service.imageAlt} className="aspect-[16/9] w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate">{service.copy}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <p className="text-xs font-semibold tracking-widest text-gold-deep uppercase">Packages</p>
          <h2 className="mt-2 max-w-2xl text-4xl">Build the inquiry. Send it before the hall date slips.</h2>
          <p className="mt-3 max-w-2xl text-slate">
            Pick the occasion, the headcount, and a tier. WhatsApp opens with the message already written
            for {brand.phones[0].display}. This is a request, not a fixed rate card.
          </p>
        </Reveal>
        <div className="mt-8">
          <Estimator />
        </div>
      </section>

      <section id="legacy" className="bg-ink py-20 text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest text-gold uppercase">Our legacy</p>
            <h2 className="mt-2 text-4xl text-paper">A Liaquatabad kitchen with a city-sized table.</h2>
            <p className="mt-4 text-line">
              {brand.owner} runs Hanif Food & Caterers from {brand.address.line}. The work is
              full-service wedding and event catering: the pots, the breads, the grill, the sweet, and
              the people who keep a 700-guest line moving.
            </p>
            <p className="mt-4 font-display text-2xl text-gold">{brand.tagline}</p>
            <p className="mt-4 text-sm text-line">
              More than 5,000 families across Karachi and nearby areas. Guest counts they publish run
              from 225 at Taj Marquee to 850 at The Grand Marquee, Cantt.
            </p>
          </Reveal>
          <div className="grid gap-3">
            {highlights.slice(0, 4).map((item) => (
              <article key={item.place} className="rounded-card border border-slate/40 bg-ink p-5">
                <p className="text-xs font-semibold tracking-widest text-gold uppercase">
                  {item.guests} guests · {item.kind}
                </p>
                <h3 className="mt-2 text-xl text-paper">{item.place}</h3>
                <p className="mt-2 text-sm text-line">{item.menu}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="coverage" className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <p className="text-xs font-semibold tracking-widest text-gold-deep uppercase">Coverage</p>
          <h2 className="mt-2 text-4xl">Karachi, and the halls just past it</h2>
          <p className="mt-3 flex items-start gap-2 text-slate">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
            {brand.coverage}
          </p>
        </Reveal>
        <ul className="mt-8 flex flex-wrap gap-2">
          {areas.map((area) => (
            <li
              key={area}
              className="rounded-full border border-line bg-mist px-4 py-2 text-sm font-medium text-ink"
            >
              {area}
            </li>
          ))}
        </ul>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-3xl">Live from our Facebook community</h3>
            <p className="mt-3 text-slate">
              Recent plates, in their own captions. The page embed below follows the official feed when
              Facebook allows it.
            </p>
            <div className="mt-6 grid gap-4">
              {highlights.map((item) => (
                <article key={`${item.place}-${item.kind}`} className="rounded-2xl border border-line p-4">
                  <p className="text-sm font-semibold text-ink">
                    {item.guests} persons {item.kind} · {item.place}
                  </p>
                  <p className="mt-1 text-sm text-slate">{item.menu}</p>
                </article>
              ))}
              {reviews.map((review) => (
                <blockquote key={review.name} className="rounded-2xl bg-mist p-5">
                  <p className="font-display text-2xl text-ink">“{review.quote}”</p>
                  <footer className="mt-3 text-sm text-slate">
                    {review.name}
                    <span className="block">{review.context}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
            <Button asChild className="mt-6" variant="dark">
              <a href={brand.facebook} target="_blank" rel="noreferrer">
                Visit Official Facebook Page
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </div>
          <div className="overflow-hidden rounded-card border border-line bg-mist">
            <iframe
              title="Hanif Food & Caterers Facebook page"
              src={brand.facebookEmbed}
              className="h-96 w-full bg-paper"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ k, v }: { k: ReactNode; v: string }) {
  return (
    <div className="px-2 py-4">
      <p className="font-display text-4xl text-ink">{k}</p>
      <p className="mt-1 text-sm text-slate">{v}</p>
    </div>
  );
}
