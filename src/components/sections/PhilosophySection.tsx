import Image from "next/image";
import Link from "next/link";

const PHILOSOPHY_IMAGE_URL =
  "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=85";

export function PhilosophySection() {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="bg-surface py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-alt">
              <Image
                src={PHILOSOPHY_IMAGE_URL}
                alt="Dedaunan tropis basah terkena cahaya pagi lembut di sekitar lereng batu lembah"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
              The Sanctuary
            </p>

            <h2
              id="philosophy-heading"
              className="mt-5 font-serif text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink"
            >
              Built quietly between bamboo and <span className="italic">stone</span>.
            </h2>

            <div className="mt-8 space-y-5 text-[15px] leading-[1.65] text-ink-muted">
              <p>
                Setiap paviliun ditempatkan mengikuti kontur asli lereng Ayung
                tanpa meratakan tanah atau memotong rumpun bambu tua. Dinding
                kapur, kayu jati daur ulang, dan batu lava hitam dibiarkan
                menua bersama udara lembap dataran tinggi Ubud.
              </p>
              <p>
                Tidak ada jadwal padat atau keramaian di jalur setapak. Yang
                terdengar di beranda pagi hanya aliran mata air, langkah di
                atas batu basah, dan kabut yang perlahan naik dari dasar
                lembah.
              </p>
            </div>

            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center border-b border-ink pb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-accent-clay-deep hover:text-accent-clay-deep"
              >
                Inquire About a Stay
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
