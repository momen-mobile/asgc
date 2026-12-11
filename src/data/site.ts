// ============================================================================
// Site-wide constants. This is the only place the contact details live.
// بيانات الموقع الثابتة — كل بيانات التواصل موجودة هنا فقط.
//
// BEFORE PUBLISHING / قبل النشر:
//   1. Replace the placeholder e-mail below with the company's real inbox.
//      استبدل البريد المؤقت (example.com) بالبريد الحقيقي للشركة.
//   2. Fill in the phone number and address when they are known.
//      Empty strings are hidden everywhere on the site, so nothing is invented.
//      أضف رقم الهاتف والعنوان عند توفرهما. القيم الفارغة لا تظهر في أي مكان.
// ============================================================================

export interface ContactDetails {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
}

export const site: { url: string; contact: ContactDetails } = {
  /** Canonical origin of the live site, no trailing slash. */
  url: "https://asgc.edgeone.dev",
  contact: {
    /** PLACEHOLDER — replace before publishing. */
    email: "info@example.com",
    /** International format, e.g. "+9665XXXXXXXX". Empty = not shown. */
    phone: "",
    /** Digits only, no plus sign, e.g. "9665XXXXXXXX". Empty = not shown. */
    whatsapp: "",
    /** Street, city, country on one line. Empty = not shown. */
    address: "",
  },
};

export const contactEmailHref = `mailto:${site.contact.email}`;
