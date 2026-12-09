"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { DynamicIcon } from "./IconMap";
import { Reveal } from "./Reveal";
import type { SiteContent } from "@/types/site";

interface FormErrors {
  name?: string;
  contact?: string;
  service?: string;
  details?: string;
}

export function ContactSection({
  content,
  defaultService = "",
}: {
  content: SiteContent;
  defaultService?: string;
}) {
  const { contact, services } = content;
  const [name, setName] = useState("");
  const [contactInput, setContactInput] = useState("");
  const [service, setService] = useState(defaultService);
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedContact = contactInput.trim();
    const trimmedDetails = details.trim();

    if (!trimmedName) {
      nextErrors.name = contact.form.errors.nameRequired;
    }

    if (!trimmedContact) {
      nextErrors.contact = contact.form.errors.contactRequired;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;
      if (!emailRegex.test(trimmedContact) && !phoneRegex.test(trimmedContact)) {
        nextErrors.contact = contact.form.errors.contactInvalid;
      }
    }

    if (!service) {
      nextErrors.service = contact.form.errors.serviceRequired;
    }

    if (trimmedDetails.length < 10) {
      nextErrors.details = contact.form.errors.detailsRequired;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  const handleReset = () => {
    setName("");
    setContactInput("");
    setService(defaultService);
    setDetails("");
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0f4c81] dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-400">
              {contact.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {contact.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {contact.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Features & Direct Contact Column */}
          <Reveal className="space-y-6 lg:col-span-5" delay={100}>
            <div className="space-y-4">
              {contact.features.map((feat) => (
                <div
                  key={feat.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-sky-700"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0f4c81]/10 text-[#0f4c81] dark:bg-sky-500/15 dark:text-sky-400">
                    <DynamicIcon name={feat.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-slate-100 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs text-slate-400">{contact.directInfo.emailLabel}</p>
                    <a
                      href={`mailto:${contact.directInfo.email}`}
                      className="font-semibold text-white hover:text-sky-300"
                    >
                      {contact.directInfo.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs text-slate-400">{contact.directInfo.phoneLabel}</p>
                    <p className="font-semibold text-white" dir="ltr">
                      {contact.directInfo.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs text-slate-400">{contact.directInfo.addressLabel}</p>
                    <p className="font-medium text-slate-200">{contact.directInfo.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Interactive Form Column */}
          <Reveal className="lg:col-span-7" delay={180}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">
                    {contact.form.successTitle}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {contact.form.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {contact.form.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                      >
                        {contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder={contact.form.namePlaceholder}
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#0f4c81] focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-sky-400"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                      >
                        {contact.form.contactLabel}
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={contactInput}
                        onChange={(e) => {
                          setContactInput(e.target.value);
                          if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                        }}
                        placeholder={contact.form.contactPlaceholder}
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#0f4c81] focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-sky-400"
                      />
                      {errors.contact && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                    >
                      {contact.form.serviceLabel}
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value);
                        if (errors.service) setErrors((p) => ({ ...p, service: undefined }));
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#0f4c81] focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-sky-400"
                    >
                      <option value="">{contact.form.servicePlaceholder}</option>
                      {services.items.map((item) => (
                        <option key={item.slug} value={item.slug}>
                          {item.number} {item.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                    >
                      {contact.form.detailsLabel}
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={details}
                      onChange={(e) => {
                        setDetails(e.target.value);
                        if (errors.details) setErrors((p) => ({ ...p, details: undefined }));
                      }}
                      placeholder={contact.form.detailsPlaceholder}
                      className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-[#0f4c81] focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-sky-400"
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f4c81] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0c3d68] disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isSubmitting ? contact.form.submittingLabel : contact.form.submitLabel}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
