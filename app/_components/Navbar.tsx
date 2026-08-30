"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Tidy Up", href: "#why-tidy-up" },
  { label: "FAQ", href: "#faq" },
];

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hi Tidy Up, I'd like to request a cleaning quote."
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#F8F7F2]/97 backdrop-blur-md shadow-xs border-b border-[rgba(23,63,53,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="Tidy Up home"
          >
            <div className="w-8 h-8 rounded-lg bg-[#173F35] flex items-center justify-center flex-shrink-0 shadow-xs">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M3 14L9 4L15 14" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M5.5 10.5H12.5" stroke="#7FA69A" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span
                className="font-bold text-xl text-[#173F35] tracking-tight leading-none"
                style={{ letterSpacing: "-0.02em" }}
              >
                Tidy Up
              </span>
              <span className="text-[0.65rem] font-bold text-[#7FA69A] tracking-wider uppercase leading-tight">
                Sri Lanka
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-[#202522] hover:text-[#173F35]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm flex items-center gap-2"
              id="nav-whatsapp"
            >
              <MessageCircle className="w-4 h-4 text-[#7FA69A]" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/quote"
              className="btn btn-primary btn-sm"
              id="nav-get-quote"
            >
              Get a Quote →
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-[#173F35] hover:bg-[rgba(23,63,53,0.06)] transition-colors cursor-pointer"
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

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden bg-[#F8F7F2]/98 backdrop-blur-md border-t border-[rgba(23,63,53,0.08)] shadow-lg"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="container py-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#202522] font-semibold py-3 px-3 rounded-lg hover:bg-[rgba(23,63,53,0.05)] transition-colors text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-[rgba(23,63,53,0.08)] mt-2 flex flex-col gap-2.5">
              <Link
                href="/quote"
                className="btn btn-primary btn-lg w-full justify-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get a Quote →
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg w-full justify-center flex items-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
