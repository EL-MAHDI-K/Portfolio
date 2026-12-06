"use client";

import { useState } from "react";
import { t, type Lang } from "@/lib/i18n";
import { ui } from "@/content/dictionary";
import { profile } from "@/content/profile";

/**
 * Works without any backend: it composes the message and opens the visitor's email app.
 * To receive messages directly, replace onSubmit with a POST to a form service or a
 * Next.js route handler (see README).
 */
export default function ContactForm({ lang }: { lang: Lang }) {
  const c = ui.contact;
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const from = String(f.get("email") || "").trim();
    const company = String(f.get("company") || "").trim();
    const message = String(f.get("message") || "").trim();
    if (!name || !from || !message) {
      setError(t(c.required, lang));
      return;
    }
    setError("");
    const body = `${message}\n\n— ${name}${company ? `, ${company}` : ""}\n${from}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(t(c.subject, lang))}&body=${encodeURIComponent(body)}`;
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the address stays visible on the page */
    }
  }

  const field = "mt-1.5 block w-full border border-line bg-paper px-3.5 py-3 text-[16px] outline-none transition-colors focus:border-electric";

  return (
    <div>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-[14px] font-medium">
            {t(c.name, lang)}
            <input id="cf-name" name="name" autoComplete="name" required className={field} />
          </label>
          <label className="block text-[14px] font-medium">
            {t(c.yourEmail, lang)}
            <input id="cf-email" name="email" type="email" autoComplete="email" required className={field} />
          </label>
        </div>
        <label className="block text-[14px] font-medium">
          {t(c.company, lang)}
          <input id="cf-company" name="company" autoComplete="organization" className={field} />
        </label>
        <label className="block text-[14px] font-medium">
          {t(c.message, lang)}
          <textarea id="cf-message" name="message" rows={6} required className={field} />
        </label>
        {error && <p role="alert" className="text-[14px] text-hot">{error}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn btn-blue">{t(c.send, lang)}</button>
          <button type="button" onClick={copy} className="btn btn-line text-navy" aria-live="polite">
            {copied ? t(c.copied, lang) : t(c.copy, lang)}
          </button>
        </div>
        <p className="text-[13px] text-grey">{t(c.formNote, lang)}</p>
      </form>
    </div>
  );
}
