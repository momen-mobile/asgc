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
  /** Numbers to call, international format, in the order they should be shown. */
  phones: string[];
  /**
   * WhatsApp numbers: digits only, country code first, no plus sign. Each one
   * gets its own wa.me link and is shown as its own line, so a visitor can tell
   * the two WhatsApp lines from the number to call.
   */
  whatsappNumbers: string[];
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
    /** Company inbox on the company domain. */
    email: "info@asgc-construction.com",
    /**
     * International format, in the order they should be shown. First one is the
     * primary number; every entry gets its own tel: link.
     */
    phones: ["+201036141712"],
    /** Digits only, no plus sign. Empty list = not shown. */
    whatsappNumbers: ["201095322395", "201104825035"],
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

/** A phone number as a dialable tel: link. Keeps the plus, drops spaces and dashes. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** A WhatsApp number as a wa.me link: digits only, so the tap lands in the app. */
export const waHref = (number: string) => `https://wa.me/${number.replace(/\D/g, "")}`;

/** The same number as it is shown to a visitor: international form, one plus sign. */
export const waDisplay = (number: string) => `+${number.replace(/\D/g, "")}`;
