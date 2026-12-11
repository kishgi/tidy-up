"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
const WHATSAPP_MESSAGE = encodeURIComponent(
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hi Tidy Up, I'd like to request a cleaning quote.",
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

export default function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative w-full bg-[#F8F7F2] overflow-hidden"
      style={{ minHeight: "100svh" }}
    >
      {/* ── RIGHT: FULL-HEIGHT IMAGE (Absolute on desktop to touch right screen edge) ── */}
      <motion.div
        className="relative w-full lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:w-1/2 h-[56vw] max-h-[340px] lg:h-full lg:max-h-none"
        variants={fadeIn}
        initial="hidden"
        animate="visible"
      >
        <Image
          src="/images/hero.png"
          alt="A beautifully clean, light-filled home interior — the result of professional Tidy Up cleaning"
          fill
          priority
          quality={90}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* ── LEFT: TEXT BLOCK (Inside container to match navbar padding exactly) ── */}
      <div className="container relative z-10 lg:min-h-[100svh] flex flex-col lg:justify-between pointer-events-none">
        <motion.div
          className="w-full lg:w-1/2 flex flex-col lg:flex-1 lg:justify-between pt-8 pb-8 lg:pt-28 lg:pb-12 lg:pr-12 pointer-events-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            className="type-label text-[#202522]/50 mb-4 lg:mb-auto lg:pt-4"
          >
            TIDY UP&nbsp;&nbsp;/&nbsp;&nbsp;CLEANING
            SERVICES&nbsp;&nbsp;/&nbsp;&nbsp;SRI LANKA
          </motion.p>

          {/* Main Headline */}
          <div className="lg:py-0 lg:my-auto">
            <motion.h1
              variants={fadeUp}
              className="type-display text-[#173F35] leading-none"
            >
              YOUR
              <br />
              SPACE.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="type-display text-[#202522] leading-none mt-1"
            >
              PROPERLY
              <br />
              CARED FOR.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-md text-base text-[#202522]/70 leading-relaxed"
            >
              Professional cleaning for homes, businesses and spaces across Sri
              Lanka.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 hidden md:flex flex-wrap items-center gap-4"
            >
              <Link
                href="/quote"
                className="btn btn-primary btn-lg"
                id="hero-get-quote"
              >
                GET A QUOTE →
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold uppercase tracking-wider text-[#173F35] underline-offset-4 hover:underline transition-all"
                id="hero-whatsapp"
              >
                WhatsApp Us
              </a>
            </motion.div>
          </div>

          {/* Bottom info bar */}
          <motion.p
            variants={fadeUp}
            className="type-label text-[#202522]/40 tracking-widest pb-4 pt-5"
          >
            ISLANDWIDE
            SERVICE&nbsp;&nbsp;·&nbsp;&nbsp;RESIDENTIAL&nbsp;&nbsp;·&nbsp;&nbsp;COMMERCIAL&nbsp;&nbsp;·&nbsp;&nbsp;SPECIALIZED
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
