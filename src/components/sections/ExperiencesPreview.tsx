import Image from "next/image";
import Link from "next/link";
import { EXPERIENCES } from "@/data/experiences";

const PREVIEW_IMAGE_URL =
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85";

export function ExperiencesPreview() {
  return (
    <section
      aria-labelledby="experiences-preview-heading"
      className="bg-surface py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
              Experiences
            </p>
            <h2
              id="experiences-preview-heading"
              className="mt-4 font-serif text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink"
            >
              Daily rhythms shaped by the <span className="italic">land</span>.
            </h2>

            <ul className="mt-12 border-t border-border-sand">
              {EXPERIENCES.map((experience, index) => {
                const displayIndex = String(index + 1).padStart(2, "0");

                return (
                  <li
                    key={experience.slug}
                    className="border-b border-border-sand py-7"
                  >
                    <div className="grid grid-cols-12 items-start gap-4">
                      <span className="col-span-2 pt-1 font-sans text-[13px] font-normal tabular-nums tracking-[0.06em] text-ink-muted sm:col-span-1">
                        {displayIndex}
                      </span>

                      <div className="col-span-10 sm:col-span-8">
                        <h3 className="font-serif text-2xl font-medium leading-[1.2] tracking-[-0.01em] text-ink">
                          {experience.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] leading-[1.65] text-ink-muted">
                          {experience.summary}
                        </p>
                      </div>

                      <div className="col-span-10 col-start-3 pt-1 text-[13px] leading-[1.5] text-ink-muted sm:col-span-3 sm:col-start-10 sm:text-right">
                        <p className="font-medium text-ink">
                          {experience.duration}
                        </p>
                        <p className="mt-0.5">{experience.schedule}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10">
              <Link
                href="/experiences"
                className="inline-flex items-center border-b border-ink pb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-accent-clay-deep hover:text-accent-clay-deep"
              >
                Explore Experiences
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-20">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-alt">
              <Image
                src={PREVIEW_IMAGE_URL}
                alt="Ruang perawatan tenang dengan kain linen, batu lava hangat, dan cahaya matahari pagi"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
