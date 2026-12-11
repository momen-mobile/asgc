// ============================================================================
// Site-wide constants. This is the only place the contact details live.
// بيانات الموقع الثابتة — كل بيانات التواصل موجودة هنا فقط.
//
// The e-mail, phone and WhatsApp below are the company's real details.
// البريد والتليفون والواتساب أدناه هي بيانات الشركة الفعلية.
//
// The address is still unknown. It stays empty and hidden: empty strings are
// never rendered, so the site shows no invented location.
// العنوان لسه غير معروف، فاتساب فاضي ومش بيظهر في أي مكان.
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
    email: "Mazenfarag120@gmail.com",
    /** International format. Empty = not shown. */
    phone: "+201104825035",
    /** Digits only, no plus sign. Empty = not shown. */
    whatsapp: "201104825035",
    /** Street, city, country on one line. Empty = not shown. */
    address: "",
  },
};

export const contactEmailHref = `mailto:${site.contact.email}`;
