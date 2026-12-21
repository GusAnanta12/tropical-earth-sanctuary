"use client";

import { useState } from "react";

const TOPICS = [
  "General Inquiry",
  "Villa & Stay Question",
  "Spa & Wellness",
  "Private Event / Retreat",
  "Airport Transfer",
];

// Ganti dengan nomor WhatsApp asli (format internasional tanpa + atau spasi)
const WHATSAPP_NUMBER = "6281234567890";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Halo Tropical Earth Sanctuary,\n\nNama: ${name || "-"}\nEmail: ${email || "-"}\nTopik: ${topic}\n\nPesan:\n${message || "-"}`
  );

  if (submitted) {
    return (
      <div className="border border-border-sand bg-surface-alt p-8 md:p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-clay-deep">
          Message Received
        </p>
        <h3 className="mt-3 font-serif text-2xl font-normal text-ink">
          Thank you, {name || "guest"}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Pesan kamu mengenai <strong>{topic}</strong> sudah kami catat. Tim
          concierge kami akan membalas ke <strong>{email}</strong> sesegera
          mungkin.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-none bg-accent-green px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-accent-green-hover"
          >
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setMessage("");
            }}
            className="inline-flex h-11 items-center justify-center rounded-none border border-border-strong px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="contact-name"
          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
        >
          Full Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama lengkap kamu"
          className="mt-2 w-full rounded-none border border-border-sand bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
        >
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@email.com"
          className="mt-2 w-full rounded-none border border-border-sand bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
        />
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-none border border-border-sand bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
        >
          {TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tulis pertanyaan, kebutuhan transportasi, atau informasi lain yang kamu butuhkan..."
          className="mt-2 w-full rounded-none border border-border-sand bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center rounded-none bg-ink px-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-surface transition-colors hover:bg-accent-clay-deep sm:w-auto"
      >
        Send Message
      </button>
    </form>
  );
}