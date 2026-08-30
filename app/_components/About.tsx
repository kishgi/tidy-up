import Image from "next/image";
import { Sparkles, ShieldCheck, HeartHandshake } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="section bg-[#F8F7F2]"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7">
            <p className="label-sm mb-3">About Tidy Up</p>
            <h2
              id="about-heading"
              className="heading-xl text-[#173F35] mb-6"
              style={{ fontSize: "clamp(1.875rem, 3.5vw, 2.75rem)" }}
            >
              We take care of the cleaning.
              <br />
              <span className="text-[#7FA69A]">You take care</span> of everything else.
            </h2>

            <div className="space-y-4 body-lg text-[#202522]/85 mb-8">
              <p>
                Tidy Up is a Sri Lankan cleaning company built around one simple idea: getting a space properly cleaned shouldn't be complicated.
              </p>
              <p>
                From homes and apartments to offices, rentals and larger properties, we provide professional cleaning services designed around the needs of each space.
              </p>
              <p>
                We focus on careful work, clear communication and a straightforward customer experience — from the first request to the final inspection.
              </p>
            </div>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[rgba(23,63,53,0.1)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#173F35]/10 text-[#173F35] flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-[#173F35]">Careful Work</h3>
                  <p className="text-xs text-[#202522]/70">Structured checklists</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#173F35]/10 text-[#173F35] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-[#173F35]">Clear Pricing</h3>
                  <p className="text-xs text-[#202522]/70">No hidden surprises</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#173F35]/10 text-[#173F35] flex items-center justify-center flex-shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-[#173F35]">Islandwide</h3>
                  <p className="text-xs text-[#202522]/70">Across Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Side */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-[380px] sm:h-[450px] w-full rounded-2xl overflow-hidden shadow-md border border-[rgba(23,63,53,0.08)]">
              <Image
                src="/images/service-full.png"
                alt="Tidy Up professional cleaning team outcome in Sri Lanka"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#173F35]/60 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7FA69A] mb-1">
                  Our Mission
                </p>
                <p className="text-sm font-medium text-[#202522] leading-snug">
                  "Delivering clean, welcoming spaces with reliability and human care."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
