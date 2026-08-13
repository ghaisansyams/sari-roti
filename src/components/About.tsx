import Image from "next/image";
import { about } from "@/lib/content";
import { Swirl, SwirlWatermark } from "./Swirl";
import { Reveal } from "./Reveal";
import { ArrowLink } from "./ui";

export function About() {
  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-[60px]">
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-2.5">
            <Swirl size={22} />
            <span className="text-[18px] text-gold lg:text-[25px]">
              {about.eyebrow}
            </span>
            <Swirl size={22} />
          </div>
          <h2 className="mt-3 text-[28px] leading-[1.25] font-semibold text-brown sm:text-[38px] lg:text-[50px]">
            {about.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          {/* Kiri: susunan tiga foto */}
          <Reveal className="grid grid-cols-2 gap-4">
            <div className="relative aspect-3/2 overflow-hidden rounded-[10px]">
              <Image src="/img/about-2.webp" alt="Kantor Sari Roti" fill sizes="(max-width:1024px) 45vw, 300px" className="object-cover" />
            </div>
            <div className="relative aspect-3/2 overflow-hidden rounded-[10px]">
              <Image src="/img/about-1.webp" alt="Proses produksi Sari Roti" fill sizes="(max-width:1024px) 45vw, 300px" className="object-cover" />
            </div>
            <div className="relative col-span-2 aspect-63/20 overflow-hidden rounded-[10px]">
              <Image src="/img/about-3.webp" alt="Pabrik Sari Roti" fill sizes="(max-width:1024px) 92vw, 630px" className="object-cover" />
            </div>
          </Reveal>

          {/* Kanan: teks + statistik */}
          <Reveal delay={0.08} className="relative isolate">
            {/* Posisi & ukuran mengikuti node 282px di x=884, y=1142 pada frame Figma */}
            <SwirlWatermark
              size={282}
              className="top-1 left-[90px] hidden opacity-35 lg:block"
            />
            <div className="relative">
              <h3 className="text-[18px] font-semibold text-brown lg:text-[22px]">
                {about.company}
              </h3>
              <p className="mt-4 max-w-[520px] text-[14px] leading-relaxed text-ink lg:text-[16px]">
                {about.body}
              </p>

              <dl className="mt-10 grid grid-cols-3 gap-4">
                {about.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="text-[24px] font-semibold text-navy lg:text-[30px]">
                      {s.value}
                    </dt>
                    <dd className="mt-1 text-[13px] text-gold lg:text-[16px]">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <ArrowLink href={about.cta.href} className="mt-12">
                {about.cta.label}
              </ArrowLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
