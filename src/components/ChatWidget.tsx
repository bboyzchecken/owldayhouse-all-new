"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "@/context/locale-context";

export function ChatWidget() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const note = [name, email, phone].filter(Boolean).join(" / ");
    const url = note
      ? `${t.contact.messenger}?ref=${encodeURIComponent(note)}`
      : t.contact.messenger;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-toast">
      {open && (
        <div className="mb-3 w-80 overflow-hidden rounded-card border border-line bg-surface shadow-card-lg">
          <div className="flex items-center justify-between border-b border-line bg-surface-subtle px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-ink">{t.chat.title}</p>
              <p className="text-xs text-muted">{t.chat.status}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="ปิดหน้าต่างแชท"
              className="text-muted hover:text-ink"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3 px-4 py-4">
            <p className="text-sm text-muted">{t.chat.intro}</p>
            <input
              type="text"
              placeholder={t.chat.nameLabel}
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="rounded-button border border-line bg-surface px-3 py-2.5 text-sm text-ink outline-none focus-visible:border-primary"
            />
            <input
              type="email"
              placeholder={t.chat.emailLabel}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="rounded-button border border-line bg-surface px-3 py-2.5 text-sm text-ink outline-none focus-visible:border-primary"
            />
            <input
              type="tel"
              placeholder={t.chat.phoneLabel}
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="rounded-button border border-line bg-surface px-3 py-2.5 text-sm text-ink outline-none focus-visible:border-primary"
            />
            <button
              type="submit"
              className="rounded-button bg-primary px-4 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover"
            >
              {t.chat.submitLabel}
            </button>
            <p className="text-center text-xs text-muted">{t.chat.privacyNote}</p>
            <a
              href={t.contact.line.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-xs font-semibold text-primary"
            >
              {t.chat.lineAlt}
            </a>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={t.chat.title}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-on-primary shadow-card-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
        </svg>
      </button>
    </div>
  );
}
