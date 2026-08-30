import Link from "next/link";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hi Tidy Up, I'd like to request a cleaning quote."
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function MobileBottomCTA() {
  return (
    <div className="mobile-bottom-cta" role="region" aria-label="Quick contact bar">
      <Link
        href="/quote"
        className="btn btn-primary flex-1 text-center justify-center"
        id="mobile-get-quote"
      >
        GET A QUOTE
      </Link>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-secondary flex-1 text-center justify-center"
        id="mobile-whatsapp"
      >
        WHATSAPP
      </a>
    </div>
  );
}
