export function AtmosphereQuote() {
  return (
    <section
      aria-label="Kutipan suasana resort"
      className="bg-surface-alt py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <figure className="mx-auto max-w-3xl text-center">
          <blockquote className="font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.015em] text-ink">
            “Morning arrives here without hurry—only <span className="italic">mist</span> over the bamboo, warm stone underfoot, and water moving through the valley.”
          </blockquote>
          <figcaption className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
            Sayan Ridge, Ubud — Field Notes
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
