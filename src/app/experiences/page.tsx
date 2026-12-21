import type { Metadata } from "next";
import { EXPERIENCES } from "@/data/experiences";
import { ExperiencesList } from "@/components/sections/ExperiencesList";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Pertunjukan seni tari Bali, jalan pagi di lembah Sayan, lokakarya gamelan tradisional, dan membatik dengan pewarna alami.",
};

export default function ExperiencesPage() {
  return (
    <div className="bg-surface pt-32 pb-20 md:pt-40 md:pb-28 lg:pb-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header Halaman */}
        <header className="max-w-2xl border-b border-border-sand pb-16 md:pb-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
            Experiences
          </p>
          <h1 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-ink">
            Curated <span className="italic text-accent-clay">activities</span>{" "}
            rooted in Ubud.
          </h1>
          <p className="mt-6 text-[15px] leading-[1.65] text-ink-muted">
            Setiap aktivitas dirancang untuk memperkenalkan budaya, alam, dan
            kerajinan Bali secara perlahan. Pilih pengalaman yang sesuai dengan
            ritme liburan Anda.
          </p>
        </header>

        <ExperiencesList items={EXPERIENCES} />
      </div>
    </div>
  );
}