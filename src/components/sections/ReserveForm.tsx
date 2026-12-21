"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { VILLAS } from "@/data/villas";
import { EXPERIENCES } from "@/data/experiences";
import { SPA_TREATMENTS } from "@/data/spa";
import { cn, formatIDR } from "@/lib/utils";

type ActivePanel = "villa" | "guests" | "dates" | "addons";
type Step = 1 | 2 | 3;

const RESORT_WHATSAPP_NUMBER = "6281337361643";
const DAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const SHORT_DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date | null, b: Date | null) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatShortDate(date: Date | null) {
  if (!date) return "—";
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

/** Mengambil daftar hari (0=Min .. 6=Sab) yang tercakup dalam rentang menginap */
function getStayDaysOfWeek(checkIn: Date | null, checkOut: Date | null): number[] {
  if (!checkIn || !checkOut) return [];
  const days = new Set<number>();
  const current = startOfDay(checkIn);
  const end = startOfDay(checkOut);

  while (current <= end) {
    days.add(current.getDay());
    current.setDate(current.getDate() + 1);
    if (days.size === 7) break;
  }
  return Array.from(days);
}

function ReserveFormContent() {
  const searchParams = useSearchParams();
  const [today, setToday] = useState<Date | null>(null);

  const [step, setStep] = useState<Step>(1);
  const [activePanel, setActivePanel] = useState<ActivePanel>("dates");

  // Stay Details State
  const [selectedVillaSlug, setSelectedVillaSlug] = useState<string>(
    VILLAS[0]?.slug ?? ""
  );
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);

  // Add-ons State
  const [selectedExperiences, setSelectedExperiences] = useState<string[]>([]);
  const [selectedSpa, setSelectedSpa] = useState<string[]>([]);
  const [removedNotice, setRemovedNotice] = useState<string | null>(null);

  // Calendar View State
  const [viewYear, setViewYear] = useState<number>(2026);
  const [viewMonth, setViewMonth] = useState<number>(11);

  useEffect(() => {
    const now = startOfDay(new Date());
    setToday(now);
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
  }, []);

  // Baca deep-link query params (?villa=, ?experience=, ?spa=)
  useEffect(() => {
    const villaParam = searchParams.get("villa");
    const expParam = searchParams.get("experience");
    const spaParam = searchParams.get("spa");

    if (villaParam && VILLAS.some((v) => v.slug === villaParam)) {
      setSelectedVillaSlug(villaParam);
    }
    if (expParam && EXPERIENCES.some((e) => e.slug === expParam)) {
      setSelectedExperiences((prev) =>
        prev.includes(expParam) ? prev : [...prev, expParam]
      );
    }
    if (spaParam && SPA_TREATMENTS.some((s) => s.slug === spaParam)) {
      setSelectedSpa((prev) =>
        prev.includes(spaParam) ? prev : [...prev, spaParam]
      );
    }
  }, [searchParams]);

  // Guest Info State (Step 2)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const selectedVilla = VILLAS.find((v) => v.slug === selectedVillaSlug);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diffMs = startOfDay(checkOut).getTime() - startOfDay(checkIn).getTime();
    return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
  }, [checkIn, checkOut]);

  const stayDaysOfWeek = useMemo(
    () => getStayDaysOfWeek(checkIn, checkOut),
    [checkIn, checkOut]
  );

  // Auto-uncheck Experience jika tanggal menginap diubah & jadwal tidak cocok
  useEffect(() => {
    if (stayDaysOfWeek.length === 0 || selectedExperiences.length === 0) return;

    const removedTitles: string[] = [];
    const validSlugs = selectedExperiences.filter((slug) => {
      const exp = EXPERIENCES.find((e) => e.slug === slug);
      if (!exp) return false;
      const isAvailable = exp.availableDays.some((d) =>
        stayDaysOfWeek.includes(d)
      );
      if (!isAvailable) removedTitles.push(exp.title);
      return isAvailable;
    });

    if (removedTitles.length > 0) {
      setSelectedExperiences(validSlugs);
      setRemovedNotice(
        `${removedTitles.join(", ")} dilepas karena tidak tersedia pada tanggal menginap Anda.`
      );
    } else {
      setRemovedNotice(null);
    }
  }, [stayDaysOfWeek, selectedExperiences]);

  const villaTotal = selectedVilla ? selectedVilla.pricePerNight * nights : 0;

  const experiencesTotal = useMemo(() => {
    return selectedExperiences.reduce((sum, slug) => {
      const item = EXPERIENCES.find((e) => e.slug === slug);
      return sum + (item ? item.pricePerGuest * adults : 0);
    }, 0);
  }, [selectedExperiences, adults]);

  const spaTotal = useMemo(() => {
    return selectedSpa.reduce((sum, slug) => {
      const item = SPA_TREATMENTS.find((s) => s.slug === slug);
      return sum + (item ? item.pricePerGuest * adults : 0);
    }, 0);
  }, [selectedSpa, adults]);

  const addOnsTotal = experiencesTotal + spaTotal;
  const totalAddOnsCount = selectedExperiences.length + selectedSpa.length;
  const estimatedTotal = villaTotal + addOnsTotal;

  const canProceedStep1 = Boolean(
    selectedVilla && checkIn && checkOut && nights > 0
  );
  const canSubmitStep2 = Boolean(
    fullName.trim() && email.trim() && phone.trim()
  );

  const toggleExperience = (slug: string, isAvailable: boolean) => {
    if (!isAvailable) return;
    setRemovedNotice(null);
    setSelectedExperiences((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleSpa = (slug: string) => {
    setSelectedSpa((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isPrevDisabled = today
    ? viewYear === today.getFullYear() && viewMonth === today.getMonth()
    : true;

  const handleDayClick = (date: Date) => {
    if (!today || date < today) return;

    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(date);
      setCheckOut(null);
      return;
    }

    if (date <= checkIn) {
      setCheckIn(date);
      setCheckOut(null);
    } else {
      setCheckOut(date);
    }
  };

  const renderMonth = (year: number, month: number) => {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const cells: (Date | null)[] = [];

    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

    return (
      <div className="w-full">
        <div className="mb-5 text-center font-serif text-xl font-normal text-ink">
          {MONTH_NAMES[month]} {year}
        </div>

        <div className="grid grid-cols-7 gap-y-1 text-center">
          {DAY_LABELS.map((label) => (
            <div
              key={label}
              className="pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle"
            >
              {label}
            </div>
          ))}

          {cells.map((date, idx) => {
            if (!date) return <div key={`empty-${idx}`} />;

            const isPast = today ? date < today : false;
            const isStart = isSameDay(date, checkIn);
            const isEnd = isSameDay(date, checkOut);
            const isInRange =
              checkIn && checkOut && date > checkIn && date < checkOut;

            return (
              <button
                key={date.toISOString()}
                type="button"
                disabled={isPast}
                onClick={() => handleDayClick(date)}
                className={cn(
                  "flex h-10 w-full items-center justify-center rounded-none text-[13px] tabular-nums transition-colors duration-200",
                  isPast && "cursor-not-allowed text-ink-subtle/40",
                  !isPast &&
                    !isStart &&
                    !isEnd &&
                    !isInRange &&
                    "cursor-pointer text-ink hover:bg-surface-alt",
                  isInRange && "bg-surface-alt text-ink",
                  (isStart || isEnd) &&
                    "cursor-pointer bg-accent-clay font-medium text-surface"
                )}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const nextMonthDate =
    viewMonth === 11
      ? { year: viewYear + 1, month: 0 }
      : { year: viewYear, month: viewMonth + 1 };

const whatsappUrl = useMemo(() => {
    const expNames = selectedExperiences
      .map((slug) => EXPERIENCES.find((e) => e.slug === slug)?.title)
      .filter(Boolean);
    const spaNames = selectedSpa
      .map((slug) => SPA_TREATMENTS.find((s) => s.slug === slug)?.title)
      .filter(Boolean);

    const lines = [
      "Halo Tropical Earth Ubud, saya ingin mengonfirmasi permintaan reservasi berikut:",
      "",
      `*Villa:* ${selectedVilla?.name ?? "-"}`,
      `*Check-in:* ${formatShortDate(checkIn)}`,
      `*Check-out:* ${formatShortDate(checkOut)} (${nights} ${nights === 1 ? "night" : "nights"})`,
      `*Guests:* ${adults} Adults${children > 0 ? `, ${children} Children` : ""}`,
    ];

    if (expNames.length > 0) {
      lines.push(`*Experiences:* ${expNames.join(", ")}`);
    }
    if (spaNames.length > 0) {
      lines.push(`*Spa Treatments:* ${spaNames.join(", ")}`);
    }

    lines.push(
      `*Estimated Total:* ${formatIDR(estimatedTotal)}`,
      "",
      `*Name:* ${fullName}`,
      `*Email:* ${email}`,
      `*Phone:* ${phone}`
    );

    if (specialRequests.trim()) {
      lines.push(`*Special Requests:* ${specialRequests.trim()}`);
    }

    const message = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${RESORT_WHATSAPP_NUMBER}?text=${message}`;
  }, [
    selectedVilla,
    checkIn,
    checkOut,
    nights,
    adults,
    children,
    selectedExperiences,
    selectedSpa,
    estimatedTotal,
    fullName,
    email,
    phone,
    specialRequests,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmitStep2) return;
    setStep(3);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
      {/* Stepper Minimalis */}
      <nav
        aria-label="Langkah reservasi"
        className="mb-10 flex flex-wrap items-center justify-center gap-6 border-b border-border-sand pb-6 sm:gap-10"
      >
        {[
          { id: 1 as Step, label: "Stay Details" },
          { id: 2 as Step, label: "Guest & Requests" },
          { id: 3 as Step, label: "Confirmation" },
        ].map((item, idx) => {
          const isActive = step === item.id;
          const isDone = step > item.id;

          return (
            <div key={item.id} className="flex items-center gap-3">
              <span
                className={cn(
                  "inline-flex h-5 w-5 items-center justify-center rounded-none border text-[10px] tabular-nums",
                  isActive
                    ? "border-ink bg-ink text-surface"
                    : isDone
                      ? "border-accent-green bg-accent-green text-surface"
                      : "border-border-strong text-ink-subtle"
                )}
              >
                {String(item.id).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  isActive
                    ? "border-b border-ink pb-0.5 text-ink"
                    : isDone
                      ? "text-accent-green"
                      : "text-ink-subtle"
                )}
              >
                {item.label}
              </span>
              {idx < 2 && (
                <span
                  aria-hidden="true"
                  className="hidden h-px w-8 bg-border-sand sm:block"
                />
              )}
            </div>
          );
        })}
      </nav>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="grid grid-cols-1 border border-border-sand bg-surface lg:grid-cols-12">
          {/* Panel Kiri: Sticky Selector Summary */}
          <aside className="flex flex-col justify-between bg-surface-alt p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-border-sand">
            <div className="space-y-6">
              {/* Field: Villa */}
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Villa
                </p>
                <button
                  type="button"
                  onClick={() => setActivePanel("villa")}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-none border bg-surface px-4 py-3.5 text-left transition-colors duration-200",
                    activePanel === "villa"
                      ? "border-ink"
                      : "border-border-strong hover:border-ink"
                  )}
                >
                  <span className="truncate text-[13px] font-medium text-ink">
                    {selectedVilla?.name ?? "Select a villa"}
                  </span>
                  <span aria-hidden="true" className="ml-3 text-xs text-ink-muted">
                    ▾
                  </span>
                </button>
              </div>

              {/* Field: Guests */}
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Guests
                </p>
                <button
                  type="button"
                  onClick={() => setActivePanel("guests")}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-none border bg-surface px-4 py-3.5 text-left transition-colors duration-200",
                    activePanel === "guests"
                      ? "border-ink"
                      : "border-border-strong hover:border-ink"
                  )}
                >
                  <span className="text-[13px] tabular-nums text-ink">
                    {adults} {adults === 1 ? "Adult" : "Adults"}
                    {children > 0
                      ? ` · ${children} ${children === 1 ? "Child" : "Children"}`
                      : ""}
                  </span>
                  <span aria-hidden="true" className="ml-3 text-xs text-ink-muted">
                    ▾
                  </span>
                </button>
              </div>

              {/* Field: Dates */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    Dates
                  </p>
                  {nights > 0 && (
                    <span className="text-[11px] font-medium tabular-nums text-accent-clay-deep">
                      {nights} {nights === 1 ? "night" : "nights"}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActivePanel("dates")}
                  className={cn(
                    "grid w-full cursor-pointer grid-cols-2 divide-x divide-border-sand rounded-none border bg-surface text-left transition-colors duration-200",
                    activePanel === "dates"
                      ? "border-ink"
                      : "border-border-strong hover:border-ink"
                  )}
                >
                  <div className="px-4 py-3">
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Check-in
                    </span>
                    <span className="mt-0.5 block text-[13px] font-medium tabular-nums text-ink">
                      {formatShortDate(checkIn)}
                    </span>
                  </div>
                  <div className="px-4 py-3">
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Check-out
                    </span>
                    <span className="mt-0.5 block text-[13px] font-medium tabular-nums text-ink">
                      {formatShortDate(checkOut)}
                    </span>
                  </div>
                </button>
              </div>

              {/* Field: Add-ons */}
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Experiences &amp; Spa
                </p>
                <button
                  type="button"
                  onClick={() => setActivePanel("addons")}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-none border bg-surface px-4 py-3.5 text-left transition-colors duration-200",
                    activePanel === "addons"
                      ? "border-ink"
                      : "border-border-strong hover:border-ink"
                  )}
                >
                  <span className="text-[13px] tabular-nums text-ink">
                    {totalAddOnsCount > 0
                      ? `${totalAddOnsCount} selected`
                      : "Optional add-ons"}
                  </span>
                  <span aria-hidden="true" className="ml-3 text-xs text-ink-muted">
                    ▾
                  </span>
                </button>
              </div>

              {/* Notifikasi Auto-Uncheck */}
              {removedNotice && (
                <p className="border-l-2 border-accent-clay bg-surface px-3 py-2 text-[12px] leading-relaxed text-ink-muted">
                  {removedNotice}
                </p>
              )}

              {/* Estimasi Total */}
              {canProceedStep1 && selectedVilla && (
                <div className="space-y-2 border-t border-border-sand pt-5 text-[13px]">
                  <div className="flex justify-between gap-4 text-ink-muted">
                    <span>
                      Villa ({nights} {nights === 1 ? "night" : "nights"})
                    </span>
                    <span className="tabular-nums">{formatIDR(villaTotal)}</span>
                  </div>
                  {addOnsTotal > 0 && (
                    <div className="flex justify-between gap-4 text-ink-muted">
                      <span>Add-ons ({totalAddOnsCount})</span>
                      <span className="tabular-nums">
                        {formatIDR(addOnsTotal)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between gap-4 border-t border-border-sand pt-2.5">
                    <span className="text-[12px] font-medium text-ink">
                      Estimated Total
                    </span>
                    <span className="text-[15px] font-semibold tabular-nums text-ink">
                      {formatIDR(estimatedTotal)}
                    </span>
                  </div>
                  <p className="text-[11px] text-ink-subtle">
                    Belum termasuk pajak &amp; layanan setempat.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8">
              <button
                type="button"
                disabled={!canProceedStep1}
                onClick={() => setStep(2)}
                className={cn(
                  "inline-flex h-12 w-full items-center justify-center rounded-none px-6 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
                  canProceedStep1
                    ? "cursor-pointer bg-accent-green text-surface hover:bg-accent-green-hover"
                    : "cursor-not-allowed bg-border-strong text-ink-subtle"
                )}
              >
                Continue to Guest Details
              </button>
            </div>
          </aside>

          {/* Panel Kanan */}
          <div className="p-6 sm:p-8 lg:col-span-8 lg:p-12">
            {/* PANEL: VILLA */}
            {activePanel === "villa" && (
              <div>
                <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-ink">
                  Select a <span className="italic">villa</span>
                </h2>
                <p className="mt-2 text-[14px] text-ink-muted">
                  Pilih salah satu paviliun atau residensi untuk masa menginap
                  Anda di Sayan, Ubud.
                </p>

                <ul className="mt-8 divide-y divide-border-sand border-y border-border-sand">
                  {VILLAS.map((villa) => {
                    const isSelected = villa.slug === selectedVillaSlug;

                    return (
                      <li key={villa.slug}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedVillaSlug(villa.slug);
                            setActivePanel("dates");
                          }}
                          className={cn(
                            "flex w-full cursor-pointer flex-col justify-between gap-2 py-5 text-left transition-colors duration-200 sm:flex-row sm:items-center",
                            isSelected
                              ? "-mx-4 bg-surface-alt/60 px-4"
                              : "hover:opacity-75"
                          )}
                        >
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                              {villa.category}
                            </p>
                            <p className="mt-1 font-serif text-2xl font-normal text-ink">
                              {villa.name}
                            </p>
                            <p className="mt-1 text-[13px] tabular-nums text-ink-muted">
                              {villa.sizeSqm} m² · Max {villa.guests} guests ·{" "}
                              {villa.bedrooms} bedroom
                              {villa.bedrooms > 1 ? "s" : ""}
                            </p>
                          </div>

                          <div className="sm:text-right">
                            <p className="text-[15px] font-medium tabular-nums text-ink">
                              {formatIDR(villa.pricePerNight)}
                            </p>
                            <p className="text-[12px] text-ink-muted">/ night</p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* PANEL: GUESTS */}
            {activePanel === "guests" && (
              <div className="max-w-md">
                <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-ink">
                  Select <span className="italic">guests</span>
                </h2>
                <p className="mt-2 text-[14px] text-ink-muted">
                  Sesuaikan jumlah tamu dewasa dan anak-anak.
                </p>

                <div className="mt-8 divide-y divide-border-sand border-y border-border-sand">
                  <div className="flex items-center justify-between py-6">
                    <div>
                      <p className="text-[14px] font-medium text-ink">Adults</p>
                      <p className="text-[12px] text-ink-muted">
                        Usia 12 tahun ke atas
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setAdults((n) => Math.max(1, n - 1))}
                        aria-label="Kurangi tamu dewasa"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-border-strong text-ink transition-colors hover:border-ink"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-[15px] font-medium tabular-nums text-ink">
                        {adults}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setAdults((n) =>
                            Math.min(selectedVilla?.guests ?? 6, n + 1)
                          )
                        }
                        aria-label="Tambah tamu dewasa"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-border-strong text-ink transition-colors hover:border-ink"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-6">
                    <div>
                      <p className="text-[14px] font-medium text-ink">Children</p>
                      <p className="text-[12px] text-ink-muted">
                        Usia 11 tahun ke bawah
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setChildren((n) => Math.max(0, n - 1))}
                        aria-label="Kurangi anak-anak"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-border-strong text-ink transition-colors hover:border-ink"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-[15px] font-medium tabular-nums text-ink">
                        {children}
                      </span>
                      <button
                        type="button"
                        onClick={() => setChildren((n) => Math.min(4, n + 1))}
                        aria-label="Tambah anak-anak"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-border-strong text-ink transition-colors hover:border-ink"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setActivePanel("dates")}
                    className="inline-flex h-11 cursor-pointer items-center justify-center rounded-none border border-border-strong px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
                  >
                    Apply Guests
                  </button>
                </div>
              </div>
            )}

            {/* PANEL: DATES */}
            {activePanel === "dates" && (
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-ink">
                      Select <span className="italic">dates</span>
                    </h2>
                    <p className="mt-1.5 text-[14px] text-ink-muted">
                      Pilih tanggal check-in dan check-out Anda.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isPrevDisabled}
                      onClick={handlePrevMonth}
                      aria-label="Bulan sebelumnya"
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-none border border-border-strong text-ink transition-colors",
                        isPrevDisabled
                          ? "cursor-not-allowed opacity-35"
                          : "cursor-pointer hover:border-ink"
                      )}
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      aria-label="Bulan berikutnya"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-border-strong text-ink transition-colors hover:border-ink"
                    >
                      ›
                    </button>
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
                  {renderMonth(viewYear, viewMonth)}
                  {renderMonth(nextMonthDate.year, nextMonthDate.month)}
                </div>

                {checkIn && checkOut && (
                  <div className="mt-10 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActivePanel("addons")}
                      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-none border border-border-strong px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
                    >
                      Explore Add-ons →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* PANEL: ADD-ONS (EXPERIENCES & SPA) */}
            {activePanel === "addons" && (
              <div className="space-y-12">
                <div>
                  <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-ink">
                    Curate your <span className="italic">stay</span>
                  </h2>
                  <p className="mt-2 text-[14px] text-ink-muted">
                    Tambahkan aktivitas budaya atau perawatan spa (harga dihitung
                    untuk {adults} tamu dewasa).
                  </p>
                </div>

                {!checkIn || !checkOut ? (
                  <div className="border border-border-sand bg-surface-alt p-6 text-[14px] text-ink-muted">
                    Pilih tanggal check-in dan check-out terlebih dahulu agar
                    kami dapat memvalidasi jadwal aktivitas yang tersedia selama
                    Anda menginap.
                    <button
                      type="button"
                      onClick={() => setActivePanel("dates")}
                      className="ml-2 cursor-pointer border-b border-ink text-ink"
                    >
                      Pilih tanggal
                    </button>
                  </div>
                ) : null}

                {/* Experiences */}
                <div>
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                    Experiences
                  </p>
                  <ul className="divide-y divide-border-sand border-y border-border-sand">
                    {EXPERIENCES.map((exp) => {
                      const hasDates = stayDaysOfWeek.length > 0;
                      const isAvailable =
                        !hasDates ||
                        exp.availableDays.some((d) =>
                          stayDaysOfWeek.includes(d)
                        );
                      const isSelected = selectedExperiences.includes(exp.slug);
                      const dayNames = exp.availableDays
                        .map((d) => SHORT_DAY_NAMES[d])
                        .join(", ");

                      return (
                        <li
                          key={exp.slug}
                          className={cn(
                            "flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center",
                            !isAvailable && "opacity-50"
                          )}
                        >
                          <div className="pr-4">
                            <p className="font-serif text-xl text-ink">
                              {exp.title}
                            </p>
                            <p className="mt-1 text-[12px] text-ink-muted">
                              {exp.duration} · {exp.schedule}
                            </p>
                            {!isAvailable && (
                              <p className="mt-1 text-[11px] font-medium text-accent-clay-deep">
                                Unavailable for your selected dates ({dayNames}{" "}
                                only)
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-5 sm:justify-end">
                            <span className="text-[14px] font-medium tabular-nums text-ink">
                              {formatIDR(exp.pricePerGuest)} / pax
                            </span>
                            <button
                              type="button"
                              disabled={!isAvailable}
                              onClick={() =>
                                toggleExperience(exp.slug, isAvailable)
                              }
                              className={cn(
                                "inline-flex h-9 min-w-[96px] items-center justify-center rounded-none border px-4 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors",
                                !isAvailable
                                  ? "cursor-not-allowed border-border-sand text-ink-subtle"
                                  : isSelected
                                    ? "cursor-pointer border-accent-green bg-accent-green text-surface"
                                    : "cursor-pointer border-border-strong text-ink hover:border-ink"
                              )}
                            >
                              {isSelected ? "Added" : "Add"}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Spa Treatments */}
                <div>
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
                    Spa &amp; Wellness
                  </p>
                  <ul className="divide-y divide-border-sand border-y border-border-sand">
                    {SPA_TREATMENTS.map((spa) => {
                      const isSelected = selectedSpa.includes(spa.slug);

                      return (
                        <li
                          key={spa.slug}
                          className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center"
                        >
                          <div className="pr-4">
                            <p className="font-serif text-xl text-ink">
                              {spa.title}
                            </p>
                            <p className="mt-1 text-[12px] text-ink-muted">
                              {spa.duration} · {spa.schedule}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-5 sm:justify-end">
                            <span className="text-[14px] font-medium tabular-nums text-ink">
                              {formatIDR(spa.pricePerGuest)} / pax
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleSpa(spa.slug)}
                              className={cn(
                                "inline-flex h-9 min-w-[96px] cursor-pointer items-center justify-center rounded-none border px-4 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors",
                                isSelected
                                  ? "border-accent-green bg-accent-green text-surface"
                                  : "border-border-strong text-ink hover:border-ink"
                              )}
                            >
                              {isSelected ? "Added" : "Add"}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 border border-border-sand bg-surface lg:grid-cols-12"
        >
          <aside className="bg-surface-alt p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-border-sand">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
              Stay Summary
            </p>
            <h3 className="mt-3 font-serif text-2xl font-normal text-ink">
              {selectedVilla?.name}
            </h3>

            <dl className="mt-6 space-y-4 border-t border-border-sand pt-6 text-[13px]">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Check-in</dt>
                <dd className="font-medium tabular-nums text-ink">
                  {formatShortDate(checkIn)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Check-out</dt>
                <dd className="font-medium tabular-nums text-ink">
                  {formatShortDate(checkOut)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Duration</dt>
                <dd className="font-medium tabular-nums text-ink">
                  {nights} {nights === 1 ? "night" : "nights"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Guests</dt>
                <dd className="font-medium tabular-nums text-ink">
                  {adults} Adults{children > 0 ? `, ${children} Children` : ""}
                </dd>
              </div>

              {addOnsTotal > 0 && (
                <div className="flex justify-between gap-4 border-t border-border-sand pt-4">
                  <dt className="text-ink-muted">
                    Add-ons ({totalAddOnsCount})
                  </dt>
                  <dd className="font-medium tabular-nums text-ink">
                    {formatIDR(addOnsTotal)}
                  </dd>
                </div>
              )}

              <div className="flex justify-between gap-4 border-t border-border-sand pt-4 text-[15px]">
                <dt className="font-medium text-ink">Estimated Total</dt>
                <dd className="font-semibold tabular-nums text-ink">
                  {formatIDR(estimatedTotal)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="mt-8 inline-flex cursor-pointer items-center border-b border-ink pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent-clay-deep hover:text-accent-clay-deep"
            >
              ← Edit Stay Details
            </button>
          </aside>

          <div className="p-6 sm:p-8 lg:col-span-8 lg:p-12">
            <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-ink">
              Guest <span className="italic">details</span>
            </h2>
            <p className="mt-2 text-[14px] text-ink-muted">
              Tim kami akan menghubungi Anda untuk mengonfirmasi ketersediaan
              dan detail kedatangan.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="guest-name"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
                >
                  Full Name *
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nama lengkap sesuai identitas"
                  className="h-12 w-full rounded-none border border-border-strong bg-surface px-4 text-[14px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="guest-email"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
                >
                  Email Address *
                </label>
                <input
                  id="guest-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="h-12 w-full rounded-none border border-border-strong bg-surface px-4 text-[14px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="guest-phone"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
                >
                  WhatsApp / Phone *
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+62 812 3456 7890"
                  className="h-12 w-full rounded-none border border-border-strong bg-surface px-4 text-[14px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="special-requests"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="special-requests"
                  rows={4}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Permintaan antar-jemput bandara, preferensi diet, atau kebutuhan khusus lainnya..."
                  className="w-full rounded-none border border-border-strong bg-surface p-4 text-[14px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="submit"
                disabled={!canSubmitStep2}
                className={cn(
                  "inline-flex h-12 items-center justify-center rounded-none px-10 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
                  canSubmitStep2
                    ? "cursor-pointer bg-accent-green text-surface hover:bg-accent-green-hover"
                    : "cursor-not-allowed bg-border-strong text-ink-subtle"
                )}
              >
                Request Reservation
              </button>
            </div>
          </div>
        </form>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="mx-auto max-w-2xl border border-border-sand bg-surface p-8 text-center sm:p-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-green">
            Reservation Requested
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal tracking-[-0.015em] text-ink sm:text-4xl">
            Thank you, <span className="italic">{fullName}</span>.
          </h2>
          <p className="mt-5 text-[15px] leading-[1.65] text-ink-muted">
            Permintaan reservasi Anda untuk{" "}
            <strong className="font-medium text-ink">
              {selectedVilla?.name}
            </strong>{" "}
            ({formatShortDate(checkIn)} – {formatShortDate(checkOut)}, {nights}{" "}
            malam)
            {totalAddOnsCount > 0 && ` beserta ${totalAddOnsCount} add-ons`} telah
            kami terima. Tim reservasi akan menghubungi{" "}
            <strong className="font-medium text-ink">{email}</strong> dalam 24
            jam.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-none bg-accent-green px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-surface transition-colors hover:bg-accent-green-hover"
            >
              Confirm via WhatsApp ↗
            </a>
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-none border border-border-strong px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
            >
              Return Home
            </Link>
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setActivePanel("dates");
              }}
              className="inline-flex h-11 cursor-pointer items-center justify-center rounded-none border border-border-strong px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
            >
              Book Another Stay
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function ReserveForm() {
  return (
    <Suspense fallback={null}>
      <ReserveFormContent />
    </Suspense>
  );
}