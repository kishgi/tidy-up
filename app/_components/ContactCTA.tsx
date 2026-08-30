import Link from "next/link";
import { MessageCircle, MapPin } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hi Tidy Up, I'd like to request a cleaning quote."
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function ContactCTA() {
  return (
    <section
      className="section bg-[#173F35] text-white relative overflow-hidden"
      aria-labelledby="contact-cta-heading"
    >
      <div className="container relative z-10 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7FA69A]/20 text-[#DCC9A3] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#7FA69A]/30">
          <MapPin className="w-3.5 h-3.5 text-[#7FA69A]" />
          <span>Serving Customers Across Sri Lanka</span>
        </div>

        <h2
          id="contact-cta-heading"
          className="heading-xl text-white mb-4"
          style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
        >
          Ready to tidy up your space?
        </h2>

        <p className="body-lg text-white/85 mb-8 max-w-lg mx-auto">
          Tell us what you need cleaned and we'll take it from there. Clear quotes, careful service, islandwide availability.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
          <Link
            href="/quote"
            className="btn btn-secondary btn-lg bg-white text-[#173F35] border-white hover:bg-[#F8F7F2] shadow-md"
            id="bottom-cta-quote"
          >
            Get a Quote
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-lg shadow-md flex items-center gap-2"
            id="bottom-cta-whatsapp"
          >
            <MessageCircle className="w-5 h-5" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        <p className="text-xs text-white/70">
          Islandwide service across Sri Lanka · Transparent quotations
        </p>
      </div>
    </section>
  );
}
