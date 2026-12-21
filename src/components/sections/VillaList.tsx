"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  VILLAS,
  VILLA_CATEGORIES,
  type Villa,
  type VillaCategory,
} from "@/data/villas";
import { cn } from "@/lib/utils";

type FilterOption = "All" | VillaCategory;

function formatIDR(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

interface VillaCatalogItemProps {
  villa: Villa;
  index: number;
}

function VillaCatalogItem({ villa, index }: VillaCatalogItemProps) {
  const slides =
    villa.gallery.length > 0 ? villa.gallery : [villa.coverImage];
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = slides.length;
  const isReversed = index % 2 === 1;
  const progressWidth = ((currentIndex + 1) / totalSlides) * 100;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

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
    if (totalSlides <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;

    if (clickX < rect.width * 0.35) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  return (
    <article className="border-b border-border-sand pb-16 last:border-b-0 lg:pb-24">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Slider Gambar */}
        <div
          className={cn(
            "lg:col-span-6",
            isReversed && "lg:order-2 lg:col-start-7"
          )}
        >
          <div
            className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-surface-alt select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={handleImageClick}
            role="region"
            aria-roledescription="carousel"
            aria-label={`Galeri foto ${villa.name}`}
          >
            {slides.map((image, slideIndex) => {
              const isActive = slideIndex === currentIndex;

              return (
                <div
                  key={`${villa.slug}-${slideIndex}`}
                  aria-hidden={!isActive}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "z-10 opacity-100"
                      : "pointer-events-none z-0 opacity-0"
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>

          {/* Progress Bar + Kontrol Slide */}
          {totalSlides > 1 && (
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
                  {String(totalSlides).padStart(2, "0")}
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

        {/* Konten Teks */}
        <div
          className={cn(
            "lg:col-span-5",
            isReversed ? "lg:order-1" : "lg:col-start-8"
          )}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
            {villa.kicker} — {villa.category}
          </p>

          <h2 className="mt-4 font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-normal leading-[1.12] tracking-[-0.015em] text-ink">
            {villa.name}
          </h2>

          <p className="mt-5 text-[15px] leading-[1.65] text-ink-muted">
            {villa.shortDescription}
          </p>

          <div className="mt-7 flex flex-wrap items-baseline justify-between gap-4 border-y border-border-sand py-4 text-[13px]">
            <p className="tabular-nums text-ink-muted">
              {villa.sizeSqm} m² · {villa.guests} tamu · {villa.bedrooms} kamar
            </p>
            <p className="tabular-nums font-medium text-ink">
              {formatIDR(villa.pricePerNight)}
              <span className="font-normal text-ink-muted"> / malam</span>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={`/villas/${villa.slug}`}
              className="inline-flex h-11 items-center justify-center rounded-none border border-border-strong px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-accent-clay-deep hover:text-accent-clay-deep"
            >
              View Details
            </Link>
            <Link
              href={`/reserve?villa=${villa.slug}`}
              className="inline-flex h-11 items-center justify-center rounded-none bg-ink px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-surface transition-colors duration-300 hover:bg-accent-clay-deep"
            >
              Reserve
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function VillaCatalog() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");

  const filteredVillas =
    activeCategory === "All"
      ? VILLAS
      : VILLAS.filter((villa) => villa.category === activeCategory);

  return (
    <div>
      {/* Mobile: Dropdown minimalis 1 baris */}
      <div className="flex items-center justify-between gap-4 border-b border-border-sand pb-4 md:hidden">
        <div className="relative flex min-w-0 items-center gap-2.5">
          <label
            htmlFor="villa-category-select"
            className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
          >
            Category:
          </label>
          <select
            id="villa-category-select"
            aria-label="Filter kategori vila"
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value as FilterOption)}
            className="cursor-pointer appearance-none bg-transparent pr-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink focus:outline-none"
          >
            {VILLA_CATEGORIES.map((category) => (
              <option
                key={category}
                value={category}
                className="bg-surface text-ink"
              >
                {category}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="pointer-events-none absolute right-0 h-3 w-3 text-ink-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.25}
          >
            <polyline points="2.5 4.5 6 8 9.5 4.5" />
          </svg>
        </div>

        <span
          aria-live="polite"
          className="shrink-0 text-[13px] tabular-nums text-ink-muted"
        >
          {filteredVillas.length} vila
        </span>
      </div>

      {/* Desktop: Tab horizontal 1 baris */}
      <div
        role="group"
        aria-label="Filter kategori vila"
        className="hidden flex-wrap items-center gap-x-8 gap-y-4 border-b border-border-sand pb-5 md:flex"
      >
        {VILLA_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "relative cursor-pointer rounded-none pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
                isSelected
                  ? "text-ink"
                  : "text-ink-muted hover:text-accent-clay-deep"
              )}
            >
              {category}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 bottom-0 h-px transition-colors duration-300",
                  isSelected ? "bg-accent-green" : "bg-transparent"
                )}
              />
            </button>
          );
        })}

        <span
          aria-live="polite"
          className="ml-auto text-[13px] tabular-nums text-ink-muted"
        >
          {filteredVillas.length} vila
        </span>
      </div>

      {filteredVillas.length === 0 ? (
        <div className="border-b border-border-sand py-24 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
            No Matches
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal tracking-[-0.02em] text-ink">
            Belum ada vila dalam kategori ini.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-[1.65] text-ink-muted">
            Pilih kategori lain atau tampilkan seluruh paviliun dan residensi
            yang tersedia saat ini.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className="mt-8 inline-flex h-12 cursor-pointer items-center justify-center rounded-none border border-border-strong px-7 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-ink"
          >
            Show All Villas
          </button>
        </div>
      ) : (
        <div className="mt-14 space-y-16 md:mt-16 lg:space-y-24">
          {filteredVillas.map((villa, index) => (
            <VillaCatalogItem key={villa.slug} villa={villa} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}