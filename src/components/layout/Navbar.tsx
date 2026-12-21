"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/villas", label: "Villas" },
  { href: "/experiences", label: "Experiences" },
  { href: "/spa", label: "Spa" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isHeroRoute = pathname === "/";
  const useSolidSurface = !isHeroRoute || isScrolled || isMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          useSolidSurface
            ? "border-b border-border-sand bg-surface/95 text-ink backdrop-blur-sm"
            : "border-b border-transparent bg-transparent text-surface",
        )}
      >
        <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="font-serif text-xl font-medium tracking-[-0.01em] transition-opacity duration-300 hover:opacity-75 sm:text-2xl"
          >
            Tropical Earth
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-10 md:flex"
          >
            <ul className="flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "relative py-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                        useSolidSurface
                          ? isActive
                            ? "text-accent-green"
                            : "text-ink hover:text-accent-clay-deep"
                          : isActive
                            ? "text-surface"
                            : "text-surface/85 hover:text-surface",
                      )}
                    >
                      {link.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-x-0 -bottom-0.5 h-px",
                            useSolidSurface ? "bg-accent-green" : "bg-surface",
                          )}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/reserve"
              className={cn(
                "inline-flex h-10 items-center justify-center rounded-none border px-6 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
                useSolidSurface
                  ? "border-ink text-ink hover:border-accent-clay-deep hover:text-accent-clay-deep"
                  : "border-surface/80 text-surface hover:border-surface hover:bg-surface hover:text-ink",
              )}
            >
              Reserve
            </Link>
          </nav>

          <button
            ref={toggleButtonRef}
            type="button"
            aria-label={
              isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-none md:hidden",
              useSolidSurface ? "text-ink" : "text-surface",
            )}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.25}
            >
              <line x1="3" y1="8" x2="21" y2="8" />
              <line x1="3" y1="16" x2="21" y2="16" />
            </svg>
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-surface px-5 pb-10 pt-0 text-ink sm:px-8 md:hidden"
        >
          <div className="flex h-20 items-center justify-between border-b border-border-sand">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="font-serif text-xl font-medium tracking-[-0.01em] text-ink"
            >
              Tropical Earth
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Tutup menu navigasi"
              onClick={() => {
                setIsMenuOpen(false);
                toggleButtonRef.current?.focus();
              }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-none text-ink"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.25}
              >
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </svg>
            </button>
          </div>

          <nav aria-label="Navigasi seluler" className="py-12">
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
              Navigation
            </p>
            <ul className="divide-y divide-border-sand border-y border-border-sand">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-5 font-serif text-3xl font-normal tracking-[-0.02em] transition-colors",
                        isActive
                          ? "text-accent-green"
                          : "text-ink hover:text-accent-clay-deep",
                      )}
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="font-sans text-[11px] uppercase tracking-[0.18em] text-ink-muted"
                      >
                        ↗
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10">
              <Link
                href="/reserve"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex h-12 w-full items-center justify-center rounded-none bg-accent-green px-7 text-xs font-medium uppercase tracking-[0.16em] text-surface transition-colors hover:bg-accent-green-hover"
              >
                Reserve a Stay
              </Link>
            </div>
          </nav>

          <div className="border-t border-border-sand pt-6 text-[13px] leading-relaxed text-ink-muted">
            <p>Banjar Sayan, Ubud, Gianyar, Bali</p>
            <p className="mt-1">Check-in 15.00 WITA · Check-out 12.00 WITA</p>
          </div>
        </div>
      )}
    </>
  );
}