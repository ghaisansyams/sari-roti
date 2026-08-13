import Image from "next/image";
import { hero, products } from "@/lib/content";
import { Swirl } from "./Swirl";
import { Reveal } from "./Reveal";

function SearchBar() {
  return (
    <form
      className="mx-auto flex h-[52px] w-full max-w-[440px] items-center gap-3 rounded-full border-[1.5px] border-navy/45 bg-white px-5 transition-shadow duration-200 focus-within:border-navy focus-within:shadow-[0_0_0_4px_rgba(1,22,137,0.08)]"
      role="search"
    >
      <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-line" aria-hidden>
        <circle cx="9" cy="9" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M13.6 13.6L18 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        placeholder={hero.searchPlaceholder}
        aria-label="Cari"
        className="min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-line"
      />
      <button type="submit" aria-label="Cari" className="shrink-0 text-ink-soft transition-transform duration-200 hover:translate-x-0.5">
        <svg viewBox="0 0 22 12" className="h-3 w-5" aria-hidden>
          <path d="M0 6h20M15 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </form>
  );
}

/**
 * Strip produk berjalan otomatis.
 * Di Figma: AFTER_TIMEOUT ~0 -> SMART_ANIMATE 10s LINEAR, berulang.
 * Di sini: daftar digandakan 2x lalu digeser -50% selama 10s linear infinite.
 */
function ProductMarquee() {
  const strip = [...products, ...products];
  return (
    <div className="arc-mask relative mt-10 h-[180px] overflow-hidden sm:h-[300px] lg:mt-14 lg:h-[420px]">
      <div className="flex h-full w-max animate-(--animate-marquee-x) gap-[14px] lg:gap-[18px] hover:[animation-play-state:paused]">
        {strip.map((p, i) => (
          <div
            key={i}
            className="relative h-full w-[146px] shrink-0 overflow-hidden sm:w-[165px] lg:w-[190px]"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="190px"
              priority={i < 4}
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 lg:pt-16">
      <div className="mx-auto max-w-[1440px] px-5 text-center lg:px-[60px]">
        <Reveal>
          <p className="text-[18px] text-gold sm:text-[22px] lg:text-[25px]">
            {hero.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mt-1 text-[38px] leading-[1.1] font-semibold tracking-tight text-navy sm:text-[52px] lg:text-[70px]">
            {hero.title}
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-4 max-w-[640px] text-[14px] leading-relaxed text-ink lg:text-[16px]">
            {hero.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-7">
            <SearchBar />
          </div>
        </Reveal>
      </div>

      <ProductMarquee />

      <div className="flex justify-center pt-6 pb-16 lg:pt-8 lg:pb-24">
        <Swirl size={70} priority />
      </div>
    </section>
  );
}
