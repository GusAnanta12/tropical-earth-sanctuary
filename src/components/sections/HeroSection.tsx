import Image from "next/image";
import Link from "next/link";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2000&q=85";

export function HeroSection() {
  return (
    <section
      aria-label="Pembuka Tropical Earth Sanctuary"
      className="relative flex min-h-[92svh] w-full flex-col justify-end overflow-hidden bg-surface-dark"
    >
      <Image
        src={HERO_IMAGE_URL}
        alt="Paviliun kayu jati terbuka menghadap kolam tenang dan pepohonan tropis pada cahaya pagi di Ubud"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-surface-dark/65 via-surface-dark/30 to-surface-dark/45"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-16 pt-36 sm:px-8 md:pb-24 lg:px-12 lg:pb-28">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-surface/85">
            UBUD, BALI — SANCTUARY
          </p>

          <h1 className="mt-5 font-serif text-[clamp(3rem,7vw,6.5rem)] font-normal leading-[0.98] tracking-[-0.025em] text-surface">
            Built of teak and <span className="italic">still</span> water.
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-[1.65] text-surface/85 sm:text-base">
            Twelve timber pavilions set along the Ayung ridge, shaped around
            bamboo groves, volcanic stone, and morning mist.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/villas"
              className="inline-flex h-12 items-center justify-center rounded-none bg-accent-green px-7 text-xs font-medium uppercase tracking-[0.16em] text-surface transition-colors duration-300 hover:bg-accent-green-hover"
            >
              Explore Villas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
