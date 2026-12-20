"use client";

import { FormEvent, useState } from "react";
import { VILLAS } from "@/data/villas";

interface ContactFormProps {
  defaultVillaSlug?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export function ContactForm({ defaultVillaSlug }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedVilla, setSelectedVilla] = useState(
    defaultVillaSlug && VILLAS.some((v) => v.slug === defaultVillaSlug)
      ? defaultVillaSlug
      : VILLAS[0]?.slug ?? ""
  );
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Nama lengkap wajib diisi.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Masukkan alamat email yang valid.";
    }
    if (!checkIn) next.checkIn = "Pilih tanggal check-in.";
    if (!checkOut) next.checkOut = "Pilih tanggal check-out.";
    if (checkIn && checkOut && checkOut <= checkIn) {
      next.checkOut = "Tanggal check-out harus setelah check-in.";
    }
    const guestCount = Number(guests);
    if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 10) {
      next.guests = "Jumlah tamu antara 1 hingga 10 orang.";
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Proteksi spam sederhana (honeypot)
    if (honeypot.trim() !== "") {
      setStatus("error");
      setStatusMessage("Permintaan tidak dapat diproses.");
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      setStatusMessage("Periksa kembali kolom yang ditandai sebelum mengirim.");
      return;
    }

    // Simulasi pengiriman inquiry di frontend
    setStatus("success");
    setStatusMessage(
      `Terima kasih, ${name.trim()}. Permintaan ketersediaan Anda untuk tanggal ${checkIn} hingga ${checkOut} telah tercatat. Tim reservasi kami akan membalas melalui ${email.trim()}.`
    );
    setName("");
    setEmail("");
    setCheckIn("");
    setCheckOut("");
    setGuests("2");
    setNotes("");
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot hidden field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="border border-accent-success-border bg-accent-success-bg px-5 py-4 text-[14px] leading-[1.6] text-accent-success"
        >
          {statusMessage}
        </div>
      )}

      {status === "error" && statusMessage && (
        <div
          role="alert"
          className="border border-accent-danger-border bg-accent-danger-bg px-5 py-4 text-[14px] leading-[1.6] text-accent-danger"
        >
          {statusMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
          >
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Anda"
            aria-invalid={Boolean(errors.name)}
            className="mt-2 h-11 w-full rounded-none border-0 border-b border-border-strong bg-transparent px-1 text-[15px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
          />
          {errors.name && (
            <p className="mt-2 text-[12px] text-accent-danger">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@domain.com"
            aria-invalid={Boolean(errors.email)}
            className="mt-2 h-11 w-full rounded-none border-0 border-b border-border-strong bg-transparent px-1 text-[15px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
          />
          {errors.email && (
            <p className="mt-2 text-[12px] text-accent-danger">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="villa"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
          >
            Preferred Villa
          </label>
          <select
            id="villa"
            value={selectedVilla}
            onChange={(e) => setSelectedVilla(e.target.value)}
            className="mt-2 h-11 w-full rounded-none border-0 border-b border-border-strong bg-surface px-1 text-[15px] text-ink focus:border-ink focus:outline-none"
          >
            {VILLAS.map((villa) => (
              <option key={villa.slug} value={villa.slug}>
                {villa.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="guests"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
          >
            Guests
          </label>
          <input
            id="guests"
            type="number"
            min={1}
            max={10}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            aria-invalid={Boolean(errors.guests)}
            className="mt-2 h-11 w-full rounded-none border-0 border-b border-border-strong bg-transparent px-1 text-[15px] tabular-nums text-ink focus:border-ink focus:outline-none"
          />
          {errors.guests && (
            <p className="mt-2 text-[12px] text-accent-danger">
              {errors.guests}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="checkIn"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
          >
            Check-In
          </label>
          <input
            id="checkIn"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            aria-invalid={Boolean(errors.checkIn)}
            className="mt-2 h-11 w-full rounded-none border-0 border-b border-border-strong bg-transparent px-1 text-[15px] tabular-nums text-ink focus:border-ink focus:outline-none"
          />
          {errors.checkIn && (
            <p className="mt-2 text-[12px] text-accent-danger">
              {errors.checkIn}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="checkOut"
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
          >
            Check-Out
          </label>
          <input
            id="checkOut"
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            aria-invalid={Boolean(errors.checkOut)}
            className="mt-2 h-11 w-full rounded-none border-0 border-b border-border-strong bg-transparent px-1 text-[15px] tabular-nums text-ink focus:border-ink focus:outline-none"
          />
          {errors.checkOut && (
            <p className="mt-2 text-[12px] text-accent-danger">
              {errors.checkOut}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
        >
          Notes or Requests (Optional)
        </label>
        <textarea
          id="notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Perkiraan waktu tiba, kebutuhan diet, atau permintaan lain."
          className="mt-2 w-full rounded-none border-0 border-b border-border-strong bg-transparent px-1 py-2 text-[15px] leading-[1.6] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="h-12 w-full rounded-none bg-accent-green px-7 text-xs font-medium uppercase tracking-[0.16em] text-surface transition-colors hover:bg-accent-green-hover sm:w-auto"
        >
          Send Inquiry
        </button>
      </div>
    </form>
  );
}