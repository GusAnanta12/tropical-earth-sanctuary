import type { Metadata } from "next";
import { SPA_TREATMENTS } from "@/data/spa";
import { SpaList } from "@/components/sections/SpaList";

export const metadata: Metadata = {
  title: "Spa & Wellness",
  description:
    "Perawatan pijat batu vulkanik hangat, ritual boreh rempah tradisional Bali, dan facial botani di lembah Sayan, Ubud.",
};

export default function SpaPage() {
  return (
    <div className="bg-surface pt-32 pb-20 md:pt-40 md:pb-28 lg:pb-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="max-w-2xl border-b border-border-sand pb-16 md:pb-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
            Spa &amp; Wellness
          </p>
          <h1 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-ink">
            Quiet rituals to <span className="italic text-accent-clay">restore</span>{" "}
            body and breath.
          </h1>
          <p className="mt-6 text-[15px] leading-[1.65] text-ink-muted">
            Setiap perawatan diracik dari rempah, minyak botani, dan air hangat
            pegunungan. Berlangsung di bale terbuka dengan latar suara sungai dan
            angin lembah.
          </p>
        </header>

        <SpaList items={SPA_TREATMENTS} />
      </div>
    </div>
  );
}