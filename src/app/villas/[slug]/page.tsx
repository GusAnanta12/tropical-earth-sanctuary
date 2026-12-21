import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { VILLAS, getVillaBySlug } from "@/data/villas";
import { formatIDR } from "@/lib/utils";

interface VillaDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return VILLAS.map((villa) => ({ slug: villa.slug }));
}

export async function generateMetadata({
  params,
}: VillaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const villa = getVillaBySlug(slug);

  if (!villa) {
    return { title: "Villa Not Found" };
  }

  return {
    title: villa.name,
    description: villa.shortDescription,
  };
}

async function VillaDetailContent({ params }: VillaDetailPageProps) {
  const { slug } = await params;
  const villa = getVillaBySlug(slug);

  if (!villa) {
    notFound();
  }

  const specs = [
    { label: "Luas Bangunan", value: `${villa.sizeSqm} m²` },
    { label: "Kapasitas", value: `${villa.guests} tamu` },
    { label: "Kamar Tidur", value: `${villa.bedrooms} kamar` },
    { label: "Pemandangan", value: villa.category },
  ];

  return (
    <div className="bg-surface pb-24 pt-28 md:pb-32 md:pt-36 lg:pb-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10">
          <Link
            href="/villas"
            className="inline-flex items-center gap-2 border-b border-border-strong pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors duration-300 hover:border-ink hover:text-ink"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Villas</span>
          </Link>
        </div>

        <header className="mb-12 max-w-3xl border-b border-border-sand pb-10 md:mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
            {villa.kicker} — {villa.category}
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.04] tracking-[-0.02em] text-ink">
            {villa.name}
          </h1>
          <p className="mt-3 text-[15px] text-ink-muted">{villa.location}</p>
        </header>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-14 xl:grid-cols-[1fr_380px]">
          <div className="min-w-0">
            <GalleryLightbox images={villa.gallery} villaName={villa.name} />

            <section
              aria-labelledby="villa-overview-heading"
              className="mt-14 border-t border-border-sand pt-10"
            >
              <h2
                id="villa-overview-heading"
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep"
              >
                Architecture & Atmosphere
              </h2>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-ink">
                {villa.description}
              </p>

              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-border-sand py-8 sm:grid-cols-4">
                {specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                      {spec.label}
                    </dt>
                    <dd className="mt-2 font-serif text-xl font-medium tabular-nums text-ink">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              aria-labelledby="villa-materials-heading"
              className="mt-12"
            >
              <h2
                id="villa-materials-heading"
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep"
              >
                Material Palette
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {villa.materials.map((material) => (
                  <li
                    key={material}
                    className="border-b border-border-sand py-3.5 text-[15px] text-ink"
                  >
                    {material}
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="villa-amenities-heading"
              className="mt-12"
            >
              <h2
                id="villa-amenities-heading"
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep"
              >
                Included Amenities
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {villa.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="border-b border-border-sand py-3.5 text-[15px] text-ink-muted"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside
            aria-label="Ringkasan pemesanan vila"
            className="border border-border-sand bg-surface p-6 lg:sticky lg:top-28 lg:p-8"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
              Nightly Rate
            </p>
            <p className="mt-3 font-serif text-3xl font-normal tabular-nums tracking-[-0.01em] text-ink">
              {formatIDR(villa.pricePerNight)}
              <span className="ml-1.5 font-sans text-[13px] font-normal text-ink-muted">
                / malam
              </span>
            </p>

            <dl className="mt-8 space-y-4 border-y border-border-sand py-6 text-[13px]">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink-muted">Check-in</dt>
                <dd className="tabular-nums font-medium text-ink">
                  15.00 WITA
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink-muted">Check-out</dt>
                <dd className="tabular-nums font-medium text-ink">
                  12.00 WITA
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink-muted">Kapasitas maksimal</dt>
                <dd className="tabular-nums font-medium text-ink">
                  {villa.guests} tamu
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink-muted">Lokasi area</dt>
                <dd className="text-right font-medium text-ink">
                  {villa.location}
                </dd>
              </div>
            </dl>

            <Link
              href={`/reserve?villa=${villa.slug}`}
              className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-none bg-accent-green px-7 text-xs font-medium uppercase tracking-[0.16em] text-surface transition-colors duration-300 hover:bg-accent-green-hover"
            >
              Reserve This Villa
            </Link>

            <p className="mt-4 text-[13px] leading-[1.5] text-ink-muted">
              Tarif sudah termasuk sarapan musiman di beranda vila. Tidak ada
              pembayaran langsung sebelum ketersediaan dikonfirmasi.
            </p>

            <p className="mt-5 border-t border-border-sand pt-4 text-center text-[13px] text-ink-muted">
              Ada pertanyaan khusus?{" "}
              <Link
                href="/contact"
                className="border-b border-ink/40 pb-0.5 text-ink transition-colors hover:border-ink"
              >
                Contact us
              </Link>
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function VillaDetailPage({ params }: VillaDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="bg-surface pb-24 pt-28 md:pb-32 md:pt-36 lg:pb-36">
          <div className="mx-auto max-w-[1360px] px-5 text-[14px] text-ink-muted sm:px-8 lg:px-12">
            Memuat detail vila...
          </div>
        </div>
      }
    >
      <VillaDetailContent params={params} />
    </Suspense>
  );
}