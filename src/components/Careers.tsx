import Image from "next/image";
import { careers } from "@/lib/content";
import { Swirl, SwirlWatermark } from "./Swirl";
import { Reveal } from "./Reveal";
import { ArrowLink } from "./ui";

/**
 * Kolom foto yang berjalan vertikal.
 * Di Figma ini Component 3 & 4: AFTER_TIMEOUT ~0 -> SMART_ANIMATE 10s LINEAR.
 * Daftar digandakan 2x lalu digeser -50% agar sambungannya mulus.
 */
function PhotoColumn({
  images,
  reverse = false,
}: {
  images: string[];
  reverse?: boolean;
}) {
  const strip = [...images, ...images];
  return (
    <div className="h-[380px] overflow-hidden lg:h-[520px]">
      <div
        className="flex flex-col gap-4 animate-(--animate-marquee-y)"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {strip.map((src, i) => (
          <div
            key={i}
            className="relative aspect-2/1 shrink-0 overflow-hidden rounded-[10px]"
          >
            <Image
              src={src}
              alt=""
              aria-hidden
              fill
              sizes="(max-width:1024px) 45vw, 300px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Careers() {
  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 lg:grid-cols-[300px_300px_1fr] lg:gap-12 lg:px-[60px]">
        <PhotoColumn images={careers.columnA} />
        <div className="hidden lg:block lg:pt-14">
          <PhotoColumn images={careers.columnB} reverse />
        </div>

        <Reveal delay={0.08} className="relative isolate">
          {/* Node 357px di x=1008, y=3173 — di belakang paragraf, sisi kanan */}
          <SwirlWatermark
            size={357}
            className="top-[110px] left-[230px] hidden opacity-35 lg:block"
          />
          <div className="relative">
            <div className="flex items-center gap-2.5">
              <Swirl size={24} />
              <h2 className="text-[20px] font-semibold text-brown lg:text-[25px]">
                {careers.title}
              </h2>
            </div>
            <p className="mt-4 max-w-[500px] text-[13px] leading-relaxed text-ink lg:text-[14px]">
              {careers.body}
            </p>
            <ArrowLink href={careers.cta.href} className="mt-16 lg:mt-24">
              {careers.cta.label}
            </ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
