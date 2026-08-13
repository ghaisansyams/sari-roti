import Image from "next/image";
import { investor } from "@/lib/content";
import { Swirl } from "./Swirl";
import { Reveal } from "./Reveal";
import { GhostButton } from "./ui";

export function Investor() {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <Image
        src="/img/investor.webp"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="-z-10 object-cover object-right"
      />
      {/* Gradasi navy dari kiri agar teks tetap terbaca di atas foto */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy from-30% via-navy/70 via-52% to-transparent to-72%" />

      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-14 lg:flex-row lg:items-center lg:px-[60px] lg:py-16">
        <Reveal className="max-w-[430px]">
          <div className="flex items-center gap-2.5">
            <Swirl size={24} />
            <h2 className="text-[20px] font-semibold text-white lg:text-[25px]">
              {investor.title}
            </h2>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-white/90 lg:text-[14px]">
            {investor.body}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="lg:ml-auto">
          <GhostButton href={investor.cta.href}>{investor.cta.label}</GhostButton>
        </Reveal>
      </div>
    </section>
  );
}
