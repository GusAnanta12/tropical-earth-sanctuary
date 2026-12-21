"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { type Experience } from "@/data/experiences";
import { cn, formatIDR } from "@/lib/utils";

interface ExperiencesListProps {
  items: Experience[];
}

function ExperienceSlider({
  images,
  autoPlay = false,
  aspectClass = "aspect-[4/5]",
}: {
  images: Experience["images"];
  autoPlay?: boolean;
  aspectClass?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = images.length;

  useEffect(() => {
    if (!autoPlay || total <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [autoPlay, total, currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) handleNext();
    else if (diff < -50) handlePrev();
    touchStartX.current = null;
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width * 0.35) handlePrev();
    else handleNext();
  };

  if (total === 0) return null;
  const progressWidth = ((currentIndex + 1) / total) * 100;

  return (
    <div>
      <div
        className={cn(
          "relative w-full cursor-pointer overflow-hidden bg-surface-alt select-none",
          aspectClass
        )}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
      >
        {images.map((img, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={`${img.src}-${idx}`}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={cn(
                  "object-cover transition-transform ease-out will-change-transform",
                  isActive && autoPlay
                    ? "scale-[1.06] duration-[5000ms]"
                    : "scale-100 duration-[900ms]"
                )}
              />
            </div>
          );
        })}
      </div>

      {/* Progress Bar + Kontrol Slide */}
      {total > 1 && (
        <div className="mt-4">
          <div className="relative h-px w-full bg-border-sand">
            <div
              className="absolute inset-y-0 left-0 bg-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${progressWidth}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted tabular-nums">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </p>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                className="cursor-pointer text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-ink"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="cursor-pointer text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-ink"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ExperiencesList({ items }: ExperiencesListProps) {
  const [selected, setSelected] = useState<Experience | null>(null);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <>
      {/* Daftar Activities (Alternating Asymmetric Rows) */}
      <div className="divide-y divide-border-sand">
        {items.map((item, index) => {
          const isEven = index % 2 === 0;

          return (
            <article
              key={item.slug}
              className="grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24"
            >
              <div
                className={isEven ? "lg:col-span-6" : "lg:col-span-6 lg:order-2"}
              >
                <ExperienceSlider images={item.images} />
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

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="inline-flex h-11 cursor-pointer items-center justify-center rounded-none border border-border-strong px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-accent-clay-deep hover:text-accent-clay-deep"
                  >
                    Details
                  </button>

                  <Link
                    href={`/reserve?experience=${item.slug}`}
                    className="inline-block border-b border-ink pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent-clay-deep hover:text-accent-clay-deep"
                  >
                    Reserve Activity
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Slide-over Drawer Details */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="experience-drawer-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity"
            onClick={() => setSelected(null)}
          />

          {/* Panel */}
          <aside className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto bg-surface p-6 sm:p-10">
            <div className="flex items-center justify-between border-b border-border-sand pb-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                {selected.kicker} — {selected.category}
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup detail aktivitas"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-border-sand text-ink transition-colors hover:border-ink"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.25}
                >
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </svg>
              </button>
            </div>

            <div className="mt-8">
              <ExperienceSlider
                key={selected.slug}
                images={selected.images}
                autoPlay
                aspectClass="aspect-[16/10]"
              />

              <h3
                id="experience-drawer-title"
                className="mt-7 font-serif text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-ink"
              >
                {selected.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.7] text-ink-muted">
                {selected.description}
              </p>

              {/* Rate / Duration / Schedule */}
              <dl className="mt-8 space-y-3 border-t border-border-sand pt-6 text-[13px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-ink-muted">
                    Rate
                  </dt>
                  <dd className="font-medium tabular-nums text-ink">
                    {formatIDR(selected.pricePerGuest)} / pax
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-ink-muted">
                    Duration
                  </dt>
                  <dd className="font-medium text-ink">{selected.duration}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-ink-muted">
                    Schedule
                  </dt>
                  <dd className="text-right font-medium text-ink">
                    {selected.schedule}
                  </dd>
                </div>
              </dl>

              {/* Included */}
              <div className="mt-6 border-t border-border-sand pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Included
                </p>
                <ul className="mt-3 space-y-1.5 text-[14px] text-ink-muted">
                  {selected.included.map((inc) => (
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
            </div>

            <div className="mt-auto pt-10">
              <Link
                href={`/reserve?experience=${selected.slug}`}
                onClick={() => setSelected(null)}
                className="inline-flex h-12 w-full items-center justify-center rounded-none bg-accent-green px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-surface transition-colors hover:bg-accent-green-hover"
              >
                Reserve with this Activity
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}