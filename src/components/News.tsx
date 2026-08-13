import Image from "next/image";
import Link from "next/link";
import { news } from "@/lib/content";
import { Swirl } from "./Swirl";
import { Reveal } from "./Reveal";
import { ArrowRight } from "./ui";

export function News() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-[60px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="flex items-center gap-2.5">
              <Swirl size={22} />
              <span className="text-[18px] text-gold lg:text-[20px]">
                {news.eyebrow}
              </span>
            </div>
            <h2 className="mt-2 text-[24px] leading-[1.3] font-semibold text-brown lg:text-[35px]">
              {news.title.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <Link
              href={news.cta.href}
              className="group inline-flex h-[46px] items-center gap-4 rounded-full bg-navy px-7 text-[14px] text-white transition-colors duration-200 hover:bg-navy-deep lg:text-[16px]"
            >
              {news.cta.label}
              <ArrowRight className="text-gold transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {news.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-gold/35 bg-white transition-shadow duration-200 hover:shadow-[0_6px_24px_rgba(79,46,30,0.12)]">
                <div className="relative aspect-29/19 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width:640px) 92vw, (max-width:1280px) 45vw, 290px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/55 to-transparent" />
                  <time className="absolute bottom-2.5 left-3 text-[13px] text-white/95">
                    {item.date}
                  </time>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-[15px] leading-snug font-semibold text-navy lg:text-[16px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink lg:text-[14px]">
                    {item.excerpt}
                  </p>
                  <Link
                    href={news.cta.href}
                    className="mt-auto flex items-center justify-between pt-4 text-[14px] text-gold lg:text-[16px]"
                  >
                    Selengkapnya
                    <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
