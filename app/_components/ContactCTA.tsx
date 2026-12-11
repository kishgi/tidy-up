import Link from "next/link";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hi Tidy Up, I'd like to request a cleaning quote."
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function ContactCTA() {
  return (
    <section
      className="section bg-[#173F35]"
      aria-label="Contact call to action"
    >
      <div className="container">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-end">

          {/* ── HEADLINE ───────────────────────────────────────── */}
          <div className="lg:col-span-8">
            <p className="type-label !text-white mb-8" style={{ color: "#FFFFFF" }}>GET IN TOUCH</p>
            <h2
              className="type-display text-[#F8F7F2]"
              style={{ lineHeight: 0.92 }}
            >
              READY TO<br />TIDY UP<br />YOUR SPACE?
            </h2>
          </div>

          {/* ── ACTIONS ────────────────────────────────────────── */}
          <div className="lg:col-span-4 space-y-8">
            <p className="text-sm text-[#F8F7F2]/60 leading-relaxed">
              Tell us what you need cleaned and we&rsquo;ll help you take the next step.
            </p>

            <div className="hidden md:flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/quote"
                className="btn btn-ghost"
                id="cta-get-quote"
              >
                GET A QUOTE →
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                id="cta-whatsapp"
              >
                WHATSAPP US
              </a>
            </div>

            <p className="type-label !text-white" style={{ color: "#FFFFFF" }}>
              SERVING CUSTOMERS ACROSS SRI LANKA
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
