import { useEffect, useRef, useState } from "react";
import { Hammer, Mountain, Wrench, MapPin, Mail, Phone, ArrowRight, Leaf, X, ChevronLeft, ChevronRight } from "lucide-react";
import heroCabin from "@/assets/hero-cabin.jpg";
import p1 from "@/assets/gallery-1.webp";
import p2 from "@/assets/gallery-2.webp";
import p3 from "@/assets/gallery-3.webp";
import p4 from "@/assets/gallery-4.webp";
import p5 from "@/assets/gallery-5.webp";
import p6 from "@/assets/gallery-6.webp";
import p7 from "@/assets/gallery-7.webp";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setShown(true), io.disconnect()),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, shown } = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["O nás", "#o-nas"],
    ["Služby", "#sluzby"],
    ["Galerie", "#galerie"],
    ["Kontakt", "#kontakt"],
  ];
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "color-mix(in oklab, var(--background) 88%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div
            className="w-9 h-9 rounded-md flex items-center justify-center"
            style={{ background: "var(--gradient-forest)" }}
          >
            <Leaf className="w-5 h-5 text-primary-foreground" strokeWidth={2} />
          </div>
          <div className="leading-tight">
            <div
              className="font-display font-semibold tracking-tight text-[15px]"
              style={{ color: scrolled ? "var(--foreground)" : "white" }}
            >
              LPJ partners
            </div>
            <div
              className="text-[10px] uppercase tracking-[0.2em]"
              style={{ color: scrolled ? "var(--muted-foreground)" : "rgba(255,255,255,0.7)" }}
            >
              Brno · Vysočina
            </div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-9">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium transition-colors hover:opacity-70"
              style={{ color: scrolled ? "var(--foreground)" : "white" }}
            >
              {label}
            </a>
          ))}
          <a
            href="#kontakt"
            className="text-sm font-medium px-5 py-2.5 rounded-md transition-all hover:opacity-90"
            style={{ background: "var(--gradient-forest)", color: "var(--primary-foreground)" }}
          >
            Poptat realizaci
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.4);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section id="top" className="relative h-screen min-h-[680px] w-full overflow-hidden">
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
      >
        <img
          src={heroCabin}
          alt="Moderní chata v mlze na Vysočině"
          width={1920}
          height={1280}
          className="w-full h-[120%] object-cover"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      </div>
      <div className="relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 backdrop-blur-md" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
              <span className="text-xs uppercase tracking-[0.2em] text-white/90">Stavební firma · est. Brno</span>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-display font-semibold leading-[1.05] max-w-4xl">
              Stavíme vaše útočiště <br />
              <span style={{ color: "color-mix(in oklab, var(--accent) 85%, white)" }}>
                v srdci Vysočiny.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 max-w-xl text-lg text-white/80 leading-relaxed">
              LPJ partners Brno s.r.o. — precizní realizace rekreačních objektů
              od základů po střechu.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#galerie"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-md text-sm font-medium transition-all hover:translate-y-[-2px]"
                style={{ background: "var(--accent)", color: "var(--accent-foreground)", boxShadow: "var(--shadow-elegant)" }}
              >
                Prohlédnout naše realizace <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#kontakt"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-md text-sm font-medium border border-white/30 text-white backdrop-blur-md transition-all hover:bg-white/10"
              >
                Nezávazná poptávka
              </a>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 text-xs uppercase tracking-[0.3em] animate-pulse">
        ↓ scroll
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="o-nas" className="py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.25em] mb-5" style={{ color: "var(--forest)" }}>
              01 — O nás
            </div>
            <h2 className="text-4xl lg:text-5xl font-display leading-[1.1]">
              Brněnské řemeslo,<br />respekt k přírodě.
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-7 lg:pt-4">
          <Reveal delay={120}>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Jsme tři řemeslníci, kamarádi a kolegové, kteří se díky několika
              společným projektům dali dohromady a začali tvořit, budovat a
              stavět v rámci vlastní firmy.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Se sídlem v Brně se věnujeme výstavbě chat, chalup a rekreačních
              objektů — od první přípravy staveniště přes základy až po finální
              detaily dřevostavby. Každá stavba je pro nás jedinečný projekt.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {[
                ["15+", "let zkušeností"],
                ["80+", "realizovaných projektů"],
                ["100%", "vlastní tým"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="text-3xl lg:text-4xl font-display font-semibold" style={{ color: "var(--forest-deep)" }}>{n}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    {
      icon: Hammer,
      title: "Realizace staveb",
      desc: "Výstavba chat a chalup na klíč. Bytové i nebytové budovy s důrazem na precizní dřevostavby a tradiční materiály.",
      tags: ["Chaty na klíč", "Dřevostavby", "Chalupy"],
    },
    {
      icon: Mountain,
      title: "Zemní práce",
      desc: "Kompletní příprava staveniště i v náročném terénu Vysočiny. Terénní úpravy, výkopy, základové konstrukce.",
      tags: ["Terénní úpravy", "Výkopové práce", "Základy"],
    },
    {
      icon: Wrench,
      title: "Technické zázemí",
      desc: "Instalace strojů a technologií. Práce s minerálními materiály — betonové prvky, kamenné obklady, opěrné zdi.",
      tags: ["Beton", "Kamenné prvky", "Technologie"],
    },
  ];
  return (
    <section
      id="sluzby"
      className="py-28 lg:py-40 relative"
      style={{ background: "var(--secondary)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <Reveal>
              <div className="text-xs uppercase tracking-[0.25em] mb-5" style={{ color: "var(--forest)" }}>
                02 — Služby
              </div>
              <h2 className="text-4xl lg:text-5xl font-display leading-[1.1] max-w-2xl">
                Tři pilíře naší práce.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="text-muted-foreground max-w-md">
              Komplexní řešení od přípravy pozemku až po předání hotové stavby.
              Vše pod jednou střechou, s jedním zodpovědným týmem.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 140}>
              <article
                className="group h-full bg-card p-8 lg:p-10 rounded-xl transition-all duration-500 hover:translate-y-[-6px]"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div
                  className="w-14 h-14 rounded-lg flex items-center justify-center mb-8 transition-transform group-hover:scale-110"
                  style={{ background: "var(--gradient-forest)" }}
                >
                  <it.icon className="w-7 h-7 text-primary-foreground" strokeWidth={1.6} />
                </div>
                <h3 className="text-2xl font-display mb-3">{it.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{it.desc}</p>
                <div className="flex flex-wrap gap-2 pt-6 border-t border-border">
                  {it.tags.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const imgs = [
    { src: p1, label: "Dřevěná konstrukce", loc: "Vysočina", h: "lg:row-span-2" },
    { src: p2, label: "Terasa u chalupy", loc: "Vysočina", h: "" },
    { src: p3, label: "Krov ve výstavbě", loc: "Vysočina", h: "" },
    { src: p4, label: "Vazníky střechy", loc: "Vysočina", h: "" },
    { src: p5, label: "Osazení jeřábem", loc: "Vysočina", h: "lg:row-span-2" },
    { src: p6, label: "Dokončený objekt", loc: "Vysočina", h: "" },
    { src: p7, label: "Detail přesahu střechy", loc: "Vysočina", h: "" },
  ];
  const [active, setActive] = useState<number | null>(null);
  const close = () => setActive(null);
  const prev = () => setActive((i) => (i === null ? i : (i - 1 + imgs.length) % imgs.length));
  const next = () => setActive((i) => (i === null ? i : (i + 1) % imgs.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active]);

  return (
    <section id="galerie" className="py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] mb-5" style={{ color: "var(--forest)" }}>
            03 — Galerie
          </div>
          <h2 className="text-4xl lg:text-5xl font-display leading-[1.1] max-w-3xl mb-16">
            Vybrané realizace.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 lg:auto-rows-[280px]">
          {imgs.map((img, i) => (
            <Reveal key={img.label} delay={i * 80}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Otevřít ${img.label}`}
                className={`group relative overflow-hidden rounded-xl w-full ${img.h} h-[280px] lg:h-auto cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-6 text-white text-left">
                  <div className="text-xs uppercase tracking-[0.2em] opacity-70">{img.loc}</div>
                  <div className="text-lg font-display mt-1">{img.label}</div>
                </figcaption>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={imgs[active].label}
        >
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); close(); }}
            aria-label="Zavřít"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Předchozí"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Další"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <figure className="max-w-6xl w-full max-h-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={imgs[active].src}
              alt={imgs[active].label}
              className="max-h-[82vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
            />
            <figcaption className="mt-5 text-center text-white">
              <div className="text-xs uppercase tracking-[0.25em] text-white/60">{imgs[active].loc}</div>
              <div className="text-lg font-display mt-1">{imgs[active].label}</div>
              <div className="text-xs text-white/50 mt-2">{active + 1} / {imgs.length}</div>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

function Contact() {
  return (
    <section
      id="kontakt"
      className="py-28 lg:py-40 relative overflow-hidden"
      style={{ background: "var(--forest-deep)", color: "white" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.25em] mb-5 text-white/60">
              04 — Kontakt
            </div>
            <h2 className="text-4xl lg:text-5xl font-display leading-[1.1] mb-8">
              Pojďme stavět společně.
            </h2>
            <p className="text-white/70 leading-relaxed mb-10 max-w-md">
              Napište nám nezávaznou poptávku. Ozveme se zpravidla do 24 hodin
              a domluvíme osobní schůzku nebo prohlídku pozemku.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50 mb-1">Fakturační adresa</div>
                  <div>LPJ partners Brno s.r.o.</div>
                  <div className="text-sm text-white/70 mt-1">Příkop 843/4, Zábrdovice,<br />Brno-střed, 602 00</div>
                  <div className="text-sm text-white/60 mt-2">IČ: 21957819 · DIČ: CZ21957819</div>
                  <div className="text-sm text-white/60 mt-1">Působnost: Kraj Vysočina</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50 mb-1">E-mail</div>
                  <a href="mailto:info@odzakladu.cz" className="hover:underline">info@odzakladu.cz</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50 mb-1">Telefon</div>
                  <a href="tel:+420724541230" className="hover:underline">+420 724 541 230</a>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-xl overflow-hidden border border-white/10">
              <iframe
                title="Mapa Brno"
                src="https://www.openstreetmap.org/export/embed.html?bbox=16.55%2C49.15%2C16.70%2C49.25&layer=mapnik&marker=49.1951%2C16.6068"
                className="w-full h-[220px] grayscale-[40%]"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={120}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Děkujeme! Brzy se vám ozveme.");
              }}
              className="rounded-2xl p-8 lg:p-10 backdrop-blur-sm"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Jméno a příjmení" name="name" />
                <Field label="E-mail" name="email" type="email" />
                <Field label="Telefon" name="phone" />
                <Field label="Lokalita stavby" name="loc" placeholder="např. Žďárské vrchy" />
              </div>
              <div className="mt-5">
                <label className="block text-xs uppercase tracking-[0.2em] text-white/60 mb-2">Zpráva</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 rounded-md bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors resize-none"
                  placeholder="Stručně popište záměr — typ objektu, velikost pozemku, předpokládaný termín…"
                />
              </div>
              <button
                type="submit"
                className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-md text-sm font-medium transition-all hover:translate-y-[-2px]"
                style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
              >
                Odeslat poptávku <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs uppercase tracking-[0.2em] text-white/60 mb-2">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-md bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} LPJ partners Brno s.r.o. — všechna práva vyhrazena.</div>
        <div className="flex items-center gap-2">
          <Leaf className="w-4 h-4" style={{ color: "var(--forest)" }} />
          <span>Stavíme s respektem k Vysočině.</span>
        </div>
      </div>
    </footer>
  );
}

export default function Index() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
