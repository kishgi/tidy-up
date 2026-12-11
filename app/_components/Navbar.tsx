"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { serviceCategories } from "../_data/services";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hi Tidy Up, I'd like to request a cleaning quote.",
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const navLinks = [
  { label: "Services", href: "#services", hasDropdown: true },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Tidy Up", href: "#why-tidy-up" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const megaTimeout = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (pathname === "/") {
      const id = href.replace(/^\/?#/, "");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);
    } else {
      router.push(`/${href}`);
    }
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMega = () => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setIsMegaMenuOpen(true);
  };
  const closeMega = () => {
    megaTimeout.current = setTimeout(() => setIsMegaMenuOpen(false), 120);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isMegaMenuOpen
          ? "bg-[#F8F7F2]" // no border-b — dropdown is flush
          : isScrolled || isMobileMenuOpen
            ? "bg-[#F8F7F2] border-b border-[rgba(32,37,34,0.12)]"
            : "bg-transparent"
      }`}
    >
      <div className="container">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Tidy Up homepage"
            className="flex flex-col items-end leading-none group"
          >
            <span className="text-[0.55rem] md:text-[0.6rem] font-bold text-[#173F35]/50 tracking-[0.2em] uppercase mb-0.5 self-end">
              Sri Lanka
            </span>
            <span
              className="font-black text-2xl md:text-3xl text-[#173F35] tracking-tight uppercase leading-none"
              style={{ letterSpacing: "-0.03em" }}
            >
              Tidy Up
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                >
                  <button
                    onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                    className="nav-link flex items-center gap-1 cursor-pointer bg-transparent border-none py-1"
                    aria-expanded={isMegaMenuOpen}
                  >
                    {link.label}
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${isMegaMenuOpen ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 12 12"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        d="M2 4l4 4 4-4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={pathname === "/" ? link.href : `/${link.href}`}
                  className="nav-link"
                >
                  {link.label}
                </a>
              ),
            )}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link text-[#173F35] font-bold text-sm"
            >
              WhatsApp
            </a>
            <Link href="/quote" className="btn btn-primary btn-sm">
              GET A QUOTE
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-[#173F35]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>
      </div>

      {/* Mega-menu dropdown */}
      <AnimatePresence>
        {isMegaMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="hidden md:block absolute top-full left-0 right-0 bg-[#F8F7F2] border-t border-b border-[rgba(32,37,34,0.12)]"
            style={{ boxShadow: "var(--shadow-dropdown)" }}
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
          >
            <div className="container py-10">
              <div className="grid grid-cols-4 gap-12">
                {serviceCategories.map((cat) => (
                  <div key={cat.id}>
                    <p className="type-label mb-4 text-[#173F35]">
                      {cat.title}
                    </p>
                    <ul className="space-y-2">
                      {cat.services.map((svc) => (
                        <li key={svc.id}>
                          <Link
                            href={`/quote?service=${encodeURIComponent(svc.title)}`}
                            onClick={() => setIsMegaMenuOpen(false)}
                            className="text-sm text-[#202522]/70 hover:text-[#173F35] transition-colors block py-0.5 font-medium"
                          >
                            {svc.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden bg-[#F8F7F2] border-t border-[rgba(32,37,34,0.12)]"
          >
            <div className="container py-6 space-y-0">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={pathname === "/" ? link.href : `/${link.href}`}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="block py-4 text-base font-bold text-[#202522] border-b border-[rgba(32,37,34,0.08)] uppercase tracking-wide"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-6 flex flex-col gap-3">
                <Link
                  href="/quote"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn btn-primary w-full justify-center"
                >
                  GET A QUOTE
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn btn-secondary w-full justify-center"
                >
                  WHATSAPP US
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
