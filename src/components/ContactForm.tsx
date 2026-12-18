"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { telHref, waDisplay, waHref } from "@/data/site";
import { WhatsAppGlyph } from "./WhatsAppGlyph";
import type { ContactFormContent } from "@/types/site";

type Field = "name" | "phone" | "email" | "message";

/**
 * Contact form. It validates in place, then posts to /api/contact, which sends
 * the message to the company inbox from our own domain, so a visitor on a phone
 * with no mail app still reaches ASGC and still sees a confirmation. Nothing is
 * stored and no third party sees the message.
 *
 * If the send fails, or the endpoint is not configured, the form says so plainly
 * and falls back to the composed mailto plus the phone and WhatsApp links. It
 * never reports success for a message that did not send.
 */
export function ContactForm({
  content,
  email,
  phones,
  whatsappNumbers,
  callLabel,
  whatsappLabel,
}: {
  content: ContactFormContent;
  email: string;
  phones: string[];
  whatsappNumbers: string[];
  callLabel: string;
  whatsappLabel: string;
}) {
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  // Honeypot: a person never sees this field, a form-filling bot fills it.
  const [trap, setTrap] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validate = () => {
    const next: Partial<Record<Field, string>> = {};
    if (values.name.trim().length < 2) next.name = content.errors.name;
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15)
      next.phone = content.errors.phone;
    if (values.message.trim().length < 10)
      next.message = content.errors.message;
    // Optional, but if it is filled it has to be an address we can reply to.
    const address = values.email.trim();
    if (address !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address))
      next.email = content.errors.email;
    return next;
  };

  const draftMailto = () => {
    const body = [
      content.mailGreeting,
      "",
      `${content.mailName}: ${values.name.trim()}`,
      `${content.mailPhone}: ${values.phone.trim()}`,
      ...(values.email.trim()
        ? [`${content.mailEmail}: ${values.email.trim()}`]
        : []),
      "",
      values.message.trim(),
    ].join("\n");
    return `mailto:${email}?subject=${encodeURIComponent(
      content.mailSubject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const next = validate();
    setErrors(next);

    const firstInvalid: Field | null = next.name
      ? "name"
      : next.phone
        ? "phone"
        : next.message
          ? "message"
          : next.email
            ? "email"
            : null;

    if (firstInvalid) {
      const refs = {
        name: nameRef,
        phone: phoneRef,
        message: messageRef,
        email: emailRef,
      };
      refs[firstInvalid].current?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          message: values.message.trim(),
          email: values.email.trim(),
          company: trap,
          locale: document.documentElement.lang === "en" ? "en" : "ar",
        }),
      });
      if (!response.ok) throw new Error(`send failed: ${response.status}`);
      setStatus("sent");
      return;
    } catch {
      // The visitor still needs a way through, so the mail app draft is offered
      // with a plain statement that the message did not send.
      setStatus("idle");
      setMailtoHref(draftMailto());
    }
  };

  if (status === "sent") {
    return (
      <div className="card p-6 sm:p-8" role="status">
        <CheckCircle2
          className="h-8 w-8 text-emerald-600 dark:text-emerald-400"
          aria-hidden="true"
        />
        <h3 className="heading-card mt-3 text-ink-900 dark:text-white">
          {content.sentTitle}
        </h3>
        <p className="prose-body mt-2">{content.sentText}</p>
        <button
          type="button"
          onClick={() => {
            setValues({ name: "", phone: "", email: "", message: "" });
            setStatus("idle");
          }}
          className="btn btn-ghost btn-sm mt-6 px-0"
        >
          {content.again}
        </button>
      </div>
    );
  }

  if (mailtoHref) {
    return (
      <div className="card p-6 sm:p-8" role="alert">
        <Mail
          className="h-8 w-8 text-ink-500 dark:text-ink-400"
          aria-hidden="true"
        />
        <h3 className="heading-card mt-3 text-ink-900 dark:text-white">
          {content.failedTitle}
        </h3>
        <p className="prose-body mt-2">
          {content.failedText}{" "}
          <a
            href={`mailto:${email}`}
            className="font-semibold text-[#182E48] underline dark:text-accent-400"
          >
            <span dir="ltr">{email}</span>
          </a>
        </p>

        <a href={mailtoHref} className="btn btn-primary mt-5">
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>{content.openMail}</span>
        </a>

        <div className="mt-6 border-t border-ink-200 pt-5 dark:border-ink-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
            {content.orReach}
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            {phones.map((phone) => (
              <a
                key={phone}
                href={telHref(phone)}
                className="btn btn-outline btn-sm"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{callLabel}</span>
                <bdi dir="ltr" className="text-xs font-semibold opacity-80">
                  {phone}
                </bdi>
              </a>
            ))}
            {whatsappNumbers.map((number) => (
              <a
                key={number}
                href={waHref(number)}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-outline btn-sm"
              >
                <WhatsAppGlyph className="h-5 w-5" />
                <span>{whatsappLabel}</span>
                <bdi dir="ltr" className="text-xs font-semibold opacity-80">
                  {waDisplay(number)}
                </bdi>
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setMailtoHref(null);
            setValues({ name: "", phone: "", email: "", message: "" });
          }}
          className="btn btn-ghost btn-sm mt-6 px-0"
        >
          {content.again}
        </button>
      </div>
    );
  }

  const fieldClass = (field: Field) =>
    `mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-ink-900 transition-colors placeholder:text-ink-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 dark:bg-ink-950 dark:text-white ${
      errors[field]
        ? "border-red-500 dark:border-red-400"
        : "border-ink-300 dark:border-ink-700"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="text-sm font-semibold text-ink-800 dark:text-ink-100"
          >
            {content.nameLabel}{" "}
            <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder={content.namePlaceholder}
            className={fieldClass("name")}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="text-sm font-semibold text-ink-800 dark:text-ink-100"
          >
            {content.phoneLabel}{" "}
            <span className="text-red-600 dark:text-red-400">*</span>
          </label>
          <input
            ref={phoneRef}
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            value={values.phone}
            onChange={(e) =>
              setValues((v) => ({ ...v, phone: e.target.value }))
            }
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            placeholder={content.phonePlaceholder}
            className={fieldClass("phone")}
          />
          {errors.phone && (
            <p
              id="contact-phone-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400"
            >
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-email"
          className="text-sm font-semibold text-ink-800 dark:text-ink-100"
        >
          {content.emailLabel}{" "}
          <span className="font-normal text-ink-500 dark:text-ink-400">
            {content.emailOptional}
          </span>
        </label>
        <input
          ref={emailRef}
          id="contact-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          placeholder={content.emailPlaceholder}
          className={fieldClass("email")}
        />
        {errors.email && (
          <p
            id="contact-email-error"
            role="alert"
            className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="text-sm font-semibold text-ink-800 dark:text-ink-100"
        >
          {content.messageLabel}{" "}
          <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) =>
            setValues((v) => ({ ...v, message: e.target.value }))
          }
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          placeholder={content.messagePlaceholder}
          className={fieldClass("message")}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400"
          >
            {errors.message}
          </p>
        )}
      </div>

      {/* sr-only, not a big negative offset: an absolutely positioned element
          at -9999px widens the page and breaks the layout on a phone. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{status === "sending" ? content.sending : content.submit}</span>
        </button>
        <p className="text-xs text-ink-500 dark:text-ink-400">
          {content.requiredNote}
        </p>
      </div>

      <p className="mt-4 border-t border-ink-200 pt-4 text-xs leading-relaxed text-ink-500 dark:border-ink-800 dark:text-ink-400">
        {content.note}{" "}
        <a
          href={`mailto:${email}`}
          className="font-semibold text-[#182E48] underline dark:text-accent-400"
        >
          <span dir="ltr">{email}</span>
        </a>
      </p>
    </form>
  );
}
