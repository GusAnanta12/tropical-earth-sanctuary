import Image from "next/image";
import Link from "next/link";

const PREVIEW_IMAGE_URL =
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85";

export function ExperiencesPreview() {
  return (
    <section
      aria-labelledby="experiences-preview-heading"
      className="bg-surface py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Foto di Kiri */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-alt">
              <Image
                src={PREVIEW_IMAGE_URL}
                alt="Ruang perawatan tenang dengan kain linen, batu lava hangat, dan cahaya matahari pagi"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Teks di Kanan */}
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
              Experiences
            </p>

            <h2
              id="experiences-preview-heading"
              className="mt-5 font-serif text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink"
            >
              Daily rhythms shaped by the <span className="italic">land</span>.
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.65] text-ink-muted">
              <p>
                Dari jalan pagi menyusuri punggung bukit Sayan, sesi pemulihan
                dengan batu lava hangat, hingga sajian dapur yang mengikuti
                hasil panen musiman di sekitar lembah.
              </p>
              <p>
                Seluruh aktivitas dirancang dalam kelompok kecil agar ritme hari
                tetap tenang dan terasa personal.
              </p>
            </div>

            <div className="mt-10">
              <Link
                href="/experiences"
                className="inline-flex h-11 items-center justify-center rounded-none border border-border-strong px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-accent-clay-deep hover:text-accent-clay-deep"
              >
                Explore Experiences
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}