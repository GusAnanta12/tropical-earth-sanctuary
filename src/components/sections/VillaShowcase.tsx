import Image from "next/image";
import Link from "next/link";
import { VILLAS, type Villa } from "@/data/villas";
import { formatIDR } from "@/lib/utils";

function VillaMeta({ villa }: { villa: Villa }) {
  return (
    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-t border-border-sand pt-4 text-[13px] text-ink-muted">
      <p className="tabular-nums">
        {villa.sizeSqm} m² · {villa.guests} tamu · {villa.bedrooms} kamar
      </p>
      <p className="tabular-nums text-[15px] font-medium text-ink">
        {formatIDR(villa.pricePerNight)}
        <span className="ml-1 text-[13px] font-normal text-ink-muted">
          / malam
        </span>
      </p>
    </div>
  );
}

export function VillaShowcase() {
  const featured = VILLAS.filter((villa) => villa.featured);
  const [primaryVilla, secondVilla, thirdVilla] = featured;

  return (
    <section
      aria-labelledby="villas-showcase-heading"
      className="bg-surface-alt py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-border-sand pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
              Accommodations
            </p>
            <h2
              id="villas-showcase-heading"
              className="mt-4 font-serif text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink"
            >
              Signature <span className="italic">pavilions</span> & residences.
            </h2>
          </div>

          <Link
            href="/villas"
            className="inline-flex w-fit items-center border-b border-ink pb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-accent-clay-deep hover:text-accent-clay-deep"
          >
            View All Villas
          </Link>
        </div>

        {primaryVilla && (
          <article className="mt-14 lg:mt-20">
            <Link
              href={`/villas/${primaryVilla.slug}`}
              className="group grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <Image
                    src={primaryVilla.coverImage.src}
                    alt={primaryVilla.coverImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div className="border-b border-border-sand pb-8 lg:col-span-5 lg:pb-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                  {primaryVilla.kicker} — {primaryVilla.category}
                </p>
                <h3 className="mt-4 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.015em] text-ink transition-colors duration-300 group-hover:text-accent-clay-deep sm:text-4xl">
                  {primaryVilla.name}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted">
                  {primaryVilla.shortDescription}
                </p>
                <VillaMeta villa={primaryVilla} />
              </div>
            </Link>
          </article>
        )}

        <div className="mt-16 grid grid-cols-1 gap-16 border-t border-border-sand pt-16 lg:mt-24 lg:grid-cols-12 lg:gap-10 lg:pt-20">
          {secondVilla && (
            <article className="lg:col-span-5">
              <Link
                href={`/villas/${secondVilla.slug}`}
                className="group block bg-transparent"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                  <Image
                    src={secondVilla.coverImage.src}
                    alt={secondVilla.coverImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="border-b border-border-sand pb-8 pt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                    {secondVilla.kicker} — {secondVilla.category}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-medium leading-[1.2] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-accent-clay-deep">
                    {secondVilla.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-ink-muted">
                    {secondVilla.shortDescription}
                  </p>
                  <VillaMeta villa={secondVilla} />
                </div>
              </Link>
            </article>
          )}

          {thirdVilla && (
            <article className="lg:col-span-6 lg:col-start-7 lg:mt-16">
              <Link
                href={`/villas/${thirdVilla.slug}`}
                className="group block bg-transparent"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <Image
                    src={thirdVilla.coverImage.src}
                    alt={thirdVilla.coverImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="border-b border-border-sand pb-8 pt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                    {thirdVilla.kicker} — {thirdVilla.category}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-medium leading-[1.2] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-accent-clay-deep">
                    {thirdVilla.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-ink-muted">
                    {thirdVilla.shortDescription}
                  </p>
                  <VillaMeta villa={thirdVilla} />
                </div>
              </Link>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
