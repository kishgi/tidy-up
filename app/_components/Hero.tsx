import Link from "next/link";
import Image from "next/image";
import { Check, MessageCircle, MapPin } from "lucide-react";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hi Tidy Up, I'd like to request a cleaning quote.",
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const trustPoints = [
  "Islandwide service",
  "Transparent quotations",
  "Professional cleaning",
];

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: "clamp(600px, 88vh, 900px)" }}
      aria-label="Hero"
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark overlay for legibility — deep forest tint, not pure black */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.90) 40%, rgba(255,255,255,0.65) 70%, rgba(255,255,255,0.20) 100%)",
          }}
        />
      </div>

      {/* Content — constrained to max-width container, left-aligned */}
      <div
        className="container relative z-10 flex flex-col justify-center"
        style={{
          minHeight: "clamp(600px, 88vh, 900px)",
          paddingTop: "7rem",
          paddingBottom: "5rem",
        }}
      >
        <div className="max-w-2xl">
          {/* Location badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#173F35]/15 bg-[#173F35]/8 text-[#173F35] text-xs font-bold tracking-wider uppercase mb-8">
            <MapPin className="w-3.5 h-3.5 text-[#7FA69A]" />
            <span>Serving Customers Across Sri Lanka</span>
          </div>

          {/* Headline */}
          <h1
            className="heading-display text-[#173F35] mb-6"
            style={{
              fontSize: "clamp(2.75rem, 5.5vw, 4.5rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Your space.
            <br />
            <span className="text-[#7FA69A]">Properly</span> cared for.
          </h1>

          {/* Supporting copy */}
          <p
            className="body-lg text-[#202522]/85 mb-10"
            style={{
              fontSize: "clamp(1.0625rem, 1.8vw, 1.25rem)",
              lineHeight: 1.65,
              maxWidth: "34rem",
            }}
          >
            Professional cleaning services for homes, businesses and spaces
            across Sri Lanka.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Link
              href="/quote"
              className="btn btn-primary btn-lg shadow-sm"
              id="hero-get-quote"
            >
              Get a Quote →
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg flex items-center gap-2.5 shadow-sm"
              id="hero-whatsapp"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Trust badges */}
          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-[#173F35]/15"
          >
            {trustPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2 text-sm font-medium text-[#202522]/85"
              >
                <div
                  className="w-4 h-4 rounded-full bg-[#173F35] text-white flex items-center justify-center flex-shrink-0"
                >
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </div>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
