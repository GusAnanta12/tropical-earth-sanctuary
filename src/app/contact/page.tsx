import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Inquiry",
  description:
    "Hubungi tim reservasi untuk menanyakan ketersediaan vila dan jadwal kunjungan di Ubud, Bali.",
};

interface ContactPageProps {
  searchParams: Promise<{ villa?: string }>;
}

async function ContactFormWithParams({ searchParams }: ContactPageProps) {
  const { villa } = await searchParams;
  return <ContactForm defaultVillaSlug={villa} />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <div className="bg-surface pt-32 pb-20 md:pt-40 md:pb-28 lg:pb-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="max-w-2xl border-b border-border-sand pb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
            Reservation Inquiry
          </p>
          <h1 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-ink">
            Write to us before you{" "}
            <span className="italic text-accent-clay">arrive</span>.
          </h1>
          <p className="mt-6 text-[15px] leading-[1.65] text-ink-muted">
            Kirim tanggal rencana menginap dan vila pilihan Anda. Kami membalas
            setiap pesan secara langsung pada jam kerja Bali (WITA).
          </p>
        </header>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Kolom Kiri: Info Lokasi */}
          <aside className="space-y-10 lg:col-span-4">
            <div className="border-b border-border-sand pb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                Location
              </p>
              <p className="mt-3 text-[15px] leading-[1.65] text-ink">
                Banjar Sayan, Ubud
                <br />
                Gianyar, Bali 80571
              </p>
            </div>

            <div className="border-b border-border-sand pb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                Check-In & Out
              </p>
              <dl className="mt-3 space-y-2 text-[14px] text-ink-muted">
                <div className="flex justify-between">
                  <dt>Check-In</dt>
                  <dd className="tabular-nums text-ink">15.00 WITA</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Check-Out</dt>
                  <dd className="tabular-nums text-ink">12.00 WITA</dd>
                </div>
              </dl>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                Direct Desk
              </p>
              <p className="mt-3 text-[15px] leading-[1.65] text-ink">
                stay@tropicalearth.id
                <br />
                <span className="tabular-nums text-ink-muted">
                  +62 361 000 0000
                </span>
              </p>
            </div>
          </aside>

          {/* Kolom Kanan: Form Inquiry */}
          <div className="lg:col-span-7 lg:col-start-6">
            <Suspense
              fallback={
                <div className="border-b border-border-sand py-12 text-[14px] text-ink-muted">
                  Memuat formulir reservasi...
                </div>
              }
            >
              <ContactFormWithParams searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}