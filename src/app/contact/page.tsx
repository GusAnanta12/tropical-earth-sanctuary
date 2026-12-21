import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hubungi tim concierge Tropical Earth Sanctuary untuk pertanyaan umum, transportasi bandara, acara privat, atau arah lokasi di Ubud, Bali.",
};

// Ganti dengan nomor WhatsApp asli (format internasional tanpa + atau spasi)
const WHATSAPP_NUMBER = "6281234567890";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Halo Tropical Earth Sanctuary, saya ingin bertanya lebih lanjut mengenai sanctuary."
)}`;

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Banjar+Sayan,+Ubud,+Gianyar,+Bali+80571";

export default function ContactPage() {
  return (
    <div className="bg-surface pt-32 pb-20 md:pt-40 md:pb-28 lg:pb-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <header className="max-w-2xl border-b border-border-sand pb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
            Get in Touch
          </p>
          <h1 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-ink">
            Speak with our sanctuary{" "}
            <span className="italic text-accent-clay">hosts</span>.
          </h1>
          <p className="mt-6 text-[15px] leading-[1.65] text-ink-muted">
            Ada pertanyaan seputar rencana kunjungan, transportasi bandara,
            acara privat, atau informasi umum? Kirim pesan melalui formulir di
            bawah atau hubungi kami langsung.
          </p>
        </header>

        {/* Grid 2 Kolom: Info Langsung & Form Pesan Umum */}
        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Kolom Kiri: Info Kontak & WhatsApp */}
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
                Hours
              </p>
              <dl className="mt-3 space-y-2 text-[14px] text-ink-muted">
                <div className="flex justify-between">
                  <dt>Front Desk</dt>
                  <dd className="tabular-nums text-ink">07.00 – 22.00 WITA</dd>
                </div>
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

            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                  Direct Desk
                </p>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink">
                  <a
                    href="mailto:stay@tropicalearth.id"
                    className="border-b border-transparent transition-colors hover:border-ink"
                  >
                    stay@tropicalearth.id
                  </a>
                  <br />
                  <span className="tabular-nums text-ink-muted">
                    +62 361 000 0000
                  </span>
                </p>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-none border border-border-strong px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-accent-clay-deep hover:text-accent-clay-deep"
              >
                Chat via WhatsApp
              </a>
            </div>
          </aside>

          {/* Kolom Kanan: Form Pertanyaan Umum */}
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>

        {/* Bagian Arah Lokasi & Estimasi Jarak */}
        <section
          aria-labelledby="directions-heading"
          className="mt-24 border-t border-border-sand pt-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                Getting Here
              </p>
              <h2
                id="directions-heading"
                className="mt-4 font-serif text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl"
              >
                Finding your way to <span className="italic">Sayan</span>.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted">
                Terletak di punggung bukit barat Ubud yang tenang, namun tetap
                mudah dijangkau dari pusat seni dan kuliner.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <dl className="divide-y divide-border-sand border-y border-border-sand text-[14px]">
                <div className="flex items-center justify-between py-4">
                  <dt className="text-ink-muted">Pusat Ubud (Ubud Palace)</dt>
                  <dd className="tabular-nums text-ink">± 15 menit</dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-ink-muted">
                    Bandara Ngurah Rai (DPS)
                  </dt>
                  <dd className="tabular-nums text-ink">± 75 – 90 menit</dd>
                </div>
              </dl>

              <div className="mt-8">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-none border border-border-strong px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-accent-clay-deep hover:text-accent-clay-deep"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}