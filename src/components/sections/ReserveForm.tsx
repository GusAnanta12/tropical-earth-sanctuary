"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { VILLAS } from "@/data/villas";
import { cn, formatIDR } from "@/lib/utils";

type ActivePanel = "villa" | "guests" | "dates";
type Step = 1 | 2 | 3;

const DAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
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

export function ReserveForm() {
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

  // Calendar View State (diinisialisasi di client agar aman dari error prerender)
  const [viewYear, setViewYear] = useState<number>(2026);
  const [viewMonth, setViewMonth] = useState<number>(11);

  useEffect(() => {
    const now = startOfDay(new Date());
    setToday(now);
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
  }, []);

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

  const estimatedTotal = selectedVilla ? selectedVilla.pricePerNight * nights : 0;
  const canProceedStep1 = Boolean(selectedVilla && checkIn && checkOut && nights > 0);
  const canSubmitStep2 = Boolean(fullName.trim() && email.trim() && phone.trim());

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
                    "cursor-pointer bg-accent-clay text-surface font-medium"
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

      {/* STEP 1: Split Layout (Summary Kiri + Panel Dinamis Kanan) */}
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
                  <span className="text-[13px] text-ink tabular-nums">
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
                    <span className="text-[11px] font-medium text-accent-clay-deep tabular-nums">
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
                    <span className="mt-0.5 block text-[13px] font-medium text-ink tabular-nums">
                      {formatShortDate(checkIn)}
                    </span>
                  </div>
                  <div className="px-4 py-3">
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Check-out
                    </span>
                    <span className="mt-0.5 block text-[13px] font-medium text-ink tabular-nums">
                      {formatShortDate(checkOut)}
                    </span>
                  </div>
                </button>
              </div>

              {/* Estimasi Total */}
              {canProceedStep1 && selectedVilla && (
                <div className="border-t border-border-sand pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[12px] text-ink-muted">
                      Estimated stay ({nights}{" "}
                      {nights === 1 ? "night" : "nights"})
                    </span>
                    <span className="text-[15px] font-semibold text-ink tabular-nums">
                      {formatIDR(estimatedTotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-ink-subtle">
                    Belum termasuk pajak & layanan setempat.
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

          {/* Panel Kanan: Konten Dinamis */}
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
                              ? "bg-surface-alt/60 px-4 -mx-4"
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
                            <p className="mt-1 text-[13px] text-ink-muted tabular-nums">
                              {villa.sizeSqm} m² · Max {villa.guests} guests ·{" "}
                              {villa.bedrooms} bedroom
                              {villa.bedrooms > 1 ? "s" : ""}
                            </p>
                          </div>

                          <div className="sm:text-right">
                            <p className="text-[15px] font-medium text-ink tabular-nums">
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

            {/* PANEL: DATES (Dual Month Calendar) */}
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
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 2: Guest Details & Special Requests */}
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
                <dd className="font-medium text-ink tabular-nums">
                  {formatShortDate(checkIn)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Check-out</dt>
                <dd className="font-medium text-ink tabular-nums">
                  {formatShortDate(checkOut)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Duration</dt>
                <dd className="font-medium text-ink tabular-nums">
                  {nights} {nights === 1 ? "night" : "nights"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Guests</dt>
                <dd className="font-medium text-ink tabular-nums">
                  {adults} Adults{children > 0 ? `, ${children} Children` : ""}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border-sand pt-4 text-[15px]">
                <dt className="font-medium text-ink">Estimated Total</dt>
                <dd className="font-semibold text-ink tabular-nums">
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

      {/* STEP 3: Confirmation */}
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
            malam) telah kami terima. Tim reservasi akan menghubungi{" "}
            <strong className="font-medium text-ink">{email}</strong> dalam 24
            jam.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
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
              className="inline-flex h-11 cursor-pointer items-center justify-center rounded-none bg-accent-green px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-surface transition-colors hover:bg-accent-green-hover"
            >
              New Reservation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}