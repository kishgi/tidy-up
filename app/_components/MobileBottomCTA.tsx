import Link from "next/link";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hi Tidy Up, I'd like to request a cleaning quote."
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function MobileBottomCTA() {
  return (
    <div
      className="mobile-bottom-cta"
      role="region"
      aria-label="Quick contact bar"
    >
      <Link
        href="/quote"
        className="btn btn-primary flex-1 text-center justify-center font-semibold"
        id="mobile-get-quote"
        style={{ padding: "0.75rem 1rem" }}
      >
        Get a Quote
      </Link>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp flex-1 text-center justify-center font-semibold flex items-center gap-2"
        id="mobile-whatsapp"
        style={{ padding: "0.75rem 1rem" }}
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
