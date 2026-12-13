// ============================================================================
// Site-wide constants. This is the only place the contact details live.
// بيانات الموقع الثابتة — كل بيانات التواصل موجودة هنا فقط.
//
// The e-mail, phone and WhatsApp below are the company's real details.
// البريد والتليفون والواتساب أدناه هي بيانات الشركة الفعلية.
//
// The address is still unknown. It stays empty and hidden: empty strings are
// never rendered, so the site shows no invented location.
// العنوان لسه غير معروف، فمتساب فاضي ومش بيظهر في أي مكان.
// ============================================================================

export interface ContactDetails {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
}

export interface ExternalLinks {
  /** LinkedIn company page, absolute URL. Empty = not shown. */
  linkedin: string;
  /** Google Maps (or any map) link to the yard or office, absolute URL. Empty = not shown. */
  mapUrl: string;
}

export const site: { url: string; contact: ContactDetails; links: ExternalLinks } = {
  /** Canonical origin of the live site, no trailing slash. */
  url: "https://asgc.edgeone.dev",
  contact: {
    /** Company inbox. */
    email: "Mazenfarag120@gmail.com",
    /** International format. Empty = not shown. */
    phone: "+201104825035",
    /** Digits only, no plus sign. Empty = not shown. */
    whatsapp: "201104825035",
    /** Street, city, country on one line. Empty = not shown. */
    address: "",
  },
  /**
   * Off-site links. Both are empty on purpose: the site had no external profile
   * link and nothing was invented to fill the gap. Paste a real URL into either
   * line and it appears in the footer; an empty string renders nothing.
   */
  links: {
    linkedin: "",
    mapUrl: "",
  },
};

export const contactEmailHref = `mailto:${site.contact.email}`;
