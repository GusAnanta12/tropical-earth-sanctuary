import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EXPERIENCES } from "@/data/experiences";
import { formatIDR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Jalan pagi di lembah bambu, meja makan kayu bakar, ritual batu lava, dan sesi keramik lokal di Ubud.",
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
            Slow rituals shaped by{" "}
            <span className="italic text-accent-clay">ground</span> and season.
          </h1>
          <p className="mt-6 text-[15px] leading-[1.65] text-ink-muted">
            Setiap kegiatan mengikuti ritme cahaya dan cuaca di lembah. Tidak
            ada jadwal yang padat; tamu memilih waktu yang paling tenang untuk
            berjalan, makan, atau beristirahat.
          </p>
        </header>

        {/* Daftar Experiences (Alternating Asymmetric Rows) */}
        <div className="divide-y divide-border-sand">
          {EXPERIENCES.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <article
                key={item.slug}
                className="grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24"
              >
                <div
                  className={
                    isEven ? "lg:col-span-6" : "lg:col-span-6 lg:order-2"
                  }
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-alt">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div
                  className={
                    isEven
                      ? "lg:col-span-5 lg:col-start-8"
                      : "lg:col-span-5 lg:order-1"
                  }
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                    {item.kicker} — {item.category}
                  </p>
                  <h2 className="mt-4 font-serif text-[clamp(2rem,3.5vw,2.75rem)] leading-[1.08] tracking-[-0.02em] text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-5 text-[15px] leading-[1.65] text-ink-muted">
                    {item.summary}
                  </p>
                  <p className="mt-4 text-[14px] leading-[1.7] text-ink-muted">
                    {item.description}
                  </p>

                  {/* Detail Jadwal & Harga */}
                  <dl className="mt-8 space-y-3 border-t border-border-sand pt-6 text-[13px]">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="uppercase tracking-[0.14em] text-ink-muted">
                        Duration
                      </dt>
                      <dd className="font-medium text-ink">{item.duration}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="uppercase tracking-[0.14em] text-ink-muted">
                        Schedule
                      </dt>
                      <dd className="text-right font-medium text-ink">
                        {item.schedule}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="uppercase tracking-[0.14em] text-ink-muted">
                        Rate
                      </dt>
                      <dd className="font-medium tabular-nums text-ink">
                        {formatIDR(item.pricePerGuest)} / guest
                      </dd>
                    </div>
                  </dl>

                  {/* Termasuk */}
                  <div className="mt-6 border-t border-border-sand pt-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                      Included
                    </p>
                    <ul className="mt-3 space-y-1.5 text-[14px] text-ink-muted">
                      {item.included.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-px w-3 shrink-0 bg-accent-clay-deep"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/contact?experience=${item.slug}`}
                      className="inline-block border-b border-ink pb-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent-clay-deep hover:text-accent-clay-deep"
                    >
                      Inquire Schedule
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}