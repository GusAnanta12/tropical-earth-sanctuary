"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { EXPERIENCES } from "@/data/experiences";
import { cn } from "@/lib/utils";

const AUTO_SLIDE_INTERVAL = 5000;

export function ExperiencesPreview() {
  const slides = EXPERIENCES.map((exp) => ({
    slug: exp.slug,
    title: exp.title,
    category: exp.category,
    image: exp.images[0],
  }));

  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = slides.length;
  const activeSlide = slides[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  useEffect(() => {
    if (totalSlides <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, [totalSlides, currentIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;

    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }

    touchStartX.current = null;
  };

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;

    if (clickX < rect.width * 0.35) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  if (totalSlides === 0) return null;

  const progressWidth = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <section
      aria-labelledby="experiences-preview-heading"
      className="bg-surface py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Slider Foto Editorial di Kiri */}
          <div className="lg:col-span-6">
            <div
              className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-surface-alt select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onClick={handleImageClick}
              role="region"
              aria-roledescription="carousel"
              aria-label="Galeri pengalaman sanctuary"
            >
              {slides.map((slide, index) => {
                const isActive = index === currentIndex;

                return (
                  <div
                    key={slide.slug}
                    aria-hidden={!isActive}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive
                        ? "z-10 opacity-100"
                        : "pointer-events-none z-0 opacity-0"
                    )}
                  >
                    <Image
                      src={slide.image.src}
                      alt={slide.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={cn(
                        "object-cover transition-transform ease-out",
                        isActive
                          ? "scale-[1.04] duration-[6000ms]"
                          : "scale-100 duration-[1000ms]"
                      )}
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-4">
              <div className="relative h-px w-full bg-border-sand">
                <div
                  className="absolute inset-y-0 left-0 bg-ink transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${progressWidth}%` }}
                />
              </div>

              <div
                key={activeSlide.slug}
                className="mt-3 flex items-center justify-between gap-4 animate-[fadeSlide_600ms_cubic-bezier(0.22,1,0.36,1)]"
              >
                <p className="truncate text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
                  {activeSlide.title}
                </p>
                <p className="shrink-0 text-[11px] uppercase tracking-[0.16em] text-accent-clay-deep">
                  {activeSlide.category}
                </p>
              </div>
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
                Dari perjalanan pagi menyusuri pematang sawah, kelas memasak
                resep turun-temurun, hingga sesi budaya yang tenang bersama
                warga lokal Sayan.
              </p>
              <p>
                Setiap pengalaman dirancang dalam kelompok kecil agar terasa
                intim, personal, dan tidak terburu-buru.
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