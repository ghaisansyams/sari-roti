import { partner } from "@/lib/content";
import { Swirl } from "./Swirl";
import { Reveal } from "./Reveal";
import { PillButton } from "./ui";

export function Partner() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-[60px]">
        <Reveal>
          <div className="flex gap-2.5">
            <Swirl size={24} className="mt-1" />
            <h2 className="text-[20px] leading-snug font-semibold text-brown lg:text-[25px]">
              {partner.title.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
          </div>
          <p className="mt-5 max-w-[500px] text-[13px] leading-relaxed text-ink lg:text-[14px]">
            {partner.body}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col justify-center gap-5">
          {partner.actions.map((a) => (
            <PillButton key={a.label} href={a.href} tone={a.tone}>
              {a.label}
            </PillButton>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
