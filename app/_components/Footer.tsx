import Link from "next/link";
import { MessageCircle, MapPin } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Tidy Up, I'd like to request a cleaning quote."
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

// Custom Social Vector SVG Icons
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className || "w-4 h-4"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className || "w-4 h-4"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className || "w-4 h-4"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const serviceLinks = [
  { label: "Residential Cleaning", href: "#services" },
  { label: "Specialized Cleaning", href: "#services" },
  { label: "Commercial Cleaning", href: "#services" },
  { label: "Project Cleaning", href: "#services" },
];

const companyLinks = [
  { label: "About Tidy Up", href: "#about" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Tidy Up", href: "#why-tidy-up" },
  { label: "Get a Quote", href: "/quote" },
  { label: "FAQ", href: "#faq" },
];

const socialLinks = [
  {
    label: "WhatsApp",
    href: whatsappUrl,
    customIcon: MessageCircle,
  },
  {
    label: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "#",
    customIcon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "#",
    customIcon: FacebookIcon,
  },
  {
    label: "TikTok",
    href: process.env.NEXT_PUBLIC_TIKTOK_URL || "#",
    customIcon: TikTokIcon,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="section bg-[#202522] text-[#F8F7F2]/80 pt-16 pb-12"
      aria-label="Site footer"
    >
      <div className="container">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand Col */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-[#173F35] flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M3 14L9 4L15 14" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5.5 10.5H12.5" stroke="#7FA69A" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span
                className="font-bold text-xl text-white tracking-tight"
                style={{ letterSpacing: "-0.02em" }}
              >
                Tidy Up
              </span>
            </Link>

            <p className="text-sm leading-relaxed mb-4 max-w-sm text-[#F8F7F2]/75">
              Your space. Properly cared for. Professional cleaning services for homes, offices, and spaces across Sri Lanka.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#7FA69A] mb-6">
              <MapPin className="w-4 h-4 text-[#7FA69A]" />
              <span>Serving customers across Sri Lanka</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => {
                const IconComponent = s.customIcon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg bg-white/10 text-white hover:bg-[#173F35] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services Col */}
          <div>
            <h3 className="font-semibold mb-4 text-xs uppercase tracking-widest text-[#7FA69A]">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-[#F8F7F2]/75 hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Col */}
          <div>
            <h3 className="font-semibold mb-4 text-xs uppercase tracking-widest text-[#7FA69A]">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("/") ? (
                    <Link
                      href={l.href}
                      className="text-sm text-[#F8F7F2]/75 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      href={l.href}
                      className="text-sm text-[#F8F7F2]/75 hover:text-white transition-colors"
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h3 className="font-semibold mb-4 text-xs uppercase tracking-widest text-[#7FA69A]">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#7FA69A] hover:text-white font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Tidy Up</span>
                </a>
              </li>
              {process.env.NEXT_PUBLIC_PHONE && (
                <li>
                  <a
                    href={`tel:${process.env.NEXT_PUBLIC_PHONE}`}
                    className="text-[#F8F7F2]/75 hover:text-white transition-colors"
                  >
                    {process.env.NEXT_PUBLIC_PHONE}
                  </a>
                </li>
              )}
              {process.env.NEXT_PUBLIC_EMAIL && (
                <li>
                  <a
                    href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}
                    className="text-[#F8F7F2]/75 hover:text-white transition-colors"
                  >
                    {process.env.NEXT_PUBLIC_EMAIL}
                  </a>
                </li>
              )}
              <li className="text-xs text-[#F8F7F2]/60 pt-2 border-t border-white/10">
                Islandwide Service across Sri Lanka
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-6" aria-hidden="true" />

        {/* Bottom Subrow */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 text-xs text-[#F8F7F2]/50">
          <span>© {year} Tidy Up. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
