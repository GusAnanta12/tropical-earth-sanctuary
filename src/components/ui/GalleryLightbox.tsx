"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { EditorialImage } from "@/components/ui/EditorialImage";
import type { VillaImage } from "@/data/villas";

interface GalleryLightboxProps {
  images: VillaImage[];
  villaName: string;
}

export function GalleryLightbox({ images, villaName }: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null;
  const total = images.length;

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  }, [total]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        showPrev();
        return;
      }

      if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        showNext();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeLightbox, showPrev, showNext, total]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || total <= 1) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;

    if (delta > 50) {
      showNext();
    } else if (delta < -50) {
      showPrev();
    }
  };

  if (images.length === 0) return null;

  const [primaryImage, ...secondaryImages] = images;
  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <div>
      <button
        type="button"
        onClick={(e) => openLightbox(0, e.currentTarget)}
        aria-label={`Perbesar foto 1 dari ${total}: ${primaryImage.alt}`}
        className="group block w-full cursor-pointer rounded-none text-left"
      >
        <EditorialImage
          src={primaryImage.src}
          alt={primaryImage.alt}
          aspectClassName="aspect-[16/10]"
          sizes="(max-width: 1024px) 100vw, 65vw"
          priority
        />
      </button>

      {secondaryImages.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-5">
          {secondaryImages.map((image, idx) => {
            const actualIndex = idx + 1;

            return (
              <button
                key={`${image.src}-${actualIndex}`}
                type="button"
                onClick={(e) => openLightbox(actualIndex, e.currentTarget)}
                aria-label={`Perbesar foto ${actualIndex + 1} dari ${total}: ${image.alt}`}
                className="group block w-full cursor-pointer rounded-none text-left"
              >
                <EditorialImage
                  src={image.src}
                  alt={image.alt}
                  aspectClassName="aspect-[16/10]"
                  sizes="(max-width: 1024px) 50vw, 32vw"
                />
              </button>
            );
          })}
        </div>
      )}

      {isOpen && activeImage && activeIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri foto ${villaName}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-surface-dark/90 px-5 py-6 text-surface backdrop-blur-sm sm:px-8 lg:px-12 lg:py-8"
        >
          <div className="flex items-center justify-between border-b border-border-dark pb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-surface/80">
              {villaName}
            </p>

            <div className="flex items-center gap-6">
              <span className="text-[13px] tabular-nums text-surface/75">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup galeri foto"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-none border border-border-dark text-surface transition-colors duration-300 hover:border-surface"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.25}
                >
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative my-6 flex flex-1 items-center justify-center">
            {total > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Foto sebelumnya"
                className="absolute left-0 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-none border border-border-dark bg-surface-dark/70 text-surface transition-colors duration-300 hover:border-surface"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.25}
                >
                  <polyline points="15 5 8 12 15 19" />
                </svg>
              </button>
            )}

            <div className="relative h-full max-h-[72svh] w-full max-w-5xl px-14 sm:px-20">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Foto berikutnya"
                className="absolute right-0 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-none border border-border-dark bg-surface-dark/70 text-surface transition-colors duration-300 hover:border-surface"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.25}
                >
                  <polyline points="9 5 16 12 9 19" />
                </svg>
              </button>
            )}
          </div>

          <div className="border-t border-border-dark pt-4 text-center">
            <p className="mx-auto max-w-2xl text-[13px] leading-[1.5] text-surface/80">
              {activeImage.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
