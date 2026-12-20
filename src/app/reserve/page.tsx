import type { Metadata } from "next";
import { ReserveForm } from "@/components/sections/ReserveForm";

export const metadata: Metadata = {
  title: "Reserve a Stay — Tropical Earth Sanctuary",
  description:
    "Pilih vila, tanggal menginap, dan jumlah tamu untuk merencanakan masa istirahat Anda di lereng Sayan, Ubud.",
};

export default function ReservePage() {
  return (
    <main className="min-h-screen bg-surface pb-24 pt-32 md:pb-32 md:pt-36">
      <div className="mx-auto mb-12 max-w-[1360px] px-5 text-center sm:px-8 lg:px-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
          Reservations
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink">
          Plan your <span className="italic">sanctuary</span> stay.
        </h1>
      </div>

      <ReserveForm />
    </main>
  );
}