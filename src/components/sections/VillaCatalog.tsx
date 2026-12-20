"use client";

import { useState } from "react";
import Link from "next/link";
import { EditorialImage } from "@/components/ui/EditorialImage";
import {
  VILLAS,
  VILLA_CATEGORIES,
  type VillaCategory,
} from "@/data/villas";
import { cn } from "@/lib/utils";

type FilterOption = "All" | VillaCategory;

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
              <option key={category} value={category} className="bg-surface text-ink">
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
          {filteredVillas.length}{" "}
          {filteredVillas.length === 1 ? "vila" : "vila"}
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
          {filteredVillas.length}{" "}
          {filteredVillas.length === 1 ? "vila" : "vila"}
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
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:mt-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-24">
          {filteredVillas.map((villa, index) => {
            const isPortrait = index % 2 === 0;
            const hasVerticalOffset = index % 2 === 1;

            return (
              <article
                key={villa.slug}
                className={cn(hasVerticalOffset && "md:mt-16")}
              >
                <Link
                  href={`/villas/${villa.slug}`}
                  className="group block bg-transparent"
                >
                  <EditorialImage
                    src={villa.coverImage.src}
                    alt={villa.coverImage.alt}
                    aspectClassName={
                      isPortrait ? "aspect-[4/5]" : "aspect-[16/10]"
                    }
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  <div className="border-b border-border-sand pb-8 pt-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                      {villa.kicker} — {villa.category}
                    </p>

                    <h2 className="mt-3 font-serif text-2xl font-medium leading-[1.2] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-accent-clay-deep sm:text-3xl">
                      {villa.name}
                    </h2>

                    <p className="mt-3 text-[15px] leading-[1.65] text-ink-muted">
                      {villa.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border-sand pt-4 text-[13px] text-ink-muted">
                      <p className="tabular-nums">
                        {villa.sizeSqm} m² · {villa.guests} tamu ·{" "}
                        {villa.bedrooms} kamar
                      </p>
                      <span className="inline-flex h-10 items-center justify-center rounded-none border border-border-strong px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 group-hover:border-accent-clay-deep group-hover:text-accent-clay-deep">
                        View Details
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}