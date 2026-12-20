import type { Metadata } from "next";
import { VillaCatalog } from "@/components/sections/VillaCatalog";

export const metadata: Metadata = {
  title: "Villas",
  description:
    "Paviliun kayu jati, vila kolam batu hijau, dan suite berdinding kapur di lereng sungai Ayung, Ubud.",
};

export default function VillasPage() {
  return (
    <div className="bg-surface pb-24 pt-32 md:pb-32 md:pt-40 lg:pb-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="mb-14 max-w-2xl md:mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
            Accommodations
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.025em] text-ink">
            Pavilions shaped by <span className="italic">timber</span> and
            stone.
          </h1>
          <p className="mt-5 text-[15px] leading-[1.65] text-ink-muted">
            Empat tipologi hunian yang ditempatkan berjarak di antara rumpun
            bambu, aliran mata air, dan kontur lereng barat Sayan.
          </p>
        </header>

        <VillaCatalog />
      </div>
    </div>
  );
}
