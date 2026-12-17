import { MessageCircle } from "lucide-react";

/**
 * The WhatsApp mark, drawn the way the rest of the site draws icons: a lucide
 * glyph inside a filled disc in WhatsApp's own green, so the two WhatsApp lines
 * read as WhatsApp at a glance and never as a third number to call.
 */
export function WhatsAppGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#25D366] ${className}`}
    >
      <MessageCircle className="h-[68%] w-[68%] text-white" strokeWidth={2.4} />
    </span>
  );
}
