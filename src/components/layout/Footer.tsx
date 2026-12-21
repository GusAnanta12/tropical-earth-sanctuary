import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/villas", label: "Villas" },
  { href: "/experiences", label: "Experiences" },
  { href: "/spa", label: "Spa" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border-dark bg-surface-dark text-surface">
      <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-surface/70">
              The Sanctuary
            </p>
            <h2 className="mt-4 font-serif text-3xl font-normal tracking-[-0.02em] text-surface sm:text-4xl">
              Tropical Earth <span className="italic">Sanctuary</span>
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-[1.65] text-surface/75">
              Dua belas paviliun kayu jati dan batu lava di lereng sungai Ayung.
              Dirancang mengikuti kontur bambu, mata air alami, dan ritme cuaca
              Ubud.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-surface/70">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block border-b border-transparent pb-0.5 text-[15px] text-surface/85 transition-colors hover:border-surface hover:text-surface"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-surface/70">
              Location &amp; Hours
            </p>
            <address className="mt-5 space-y-3 text-[15px] not-italic leading-[1.65] text-surface/75">
              <p>
                Banjar Sayan, Ubud
                <br />
                Gianyar, Bali 80571
              </p>
              <p className="tabular-nums">
                Check-in: 15.00 WITA
                <br />
                Check-out: 12.00 WITA
              </p>
              <p>
                <a
                  href="mailto:stay@tropicalearth.id"
                  className="border-b border-surface/40 pb-0.5 text-surface/90 transition-colors hover:border-surface hover:text-surface"
                >
                  stay@tropicalearth.id
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border-dark pt-8 text-[13px] text-surface/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Tropical Earth Sanctuary</p>
          <p>Ubud, Bali — Architecture of timber, stone, and quiet ground</p>
        </div>
      </div>
    </footer>
  );
}