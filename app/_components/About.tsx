import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section
      id="about"
      className="section bg-[#F8F7F2] border-t border-[rgba(32,37,34,0.12)]"
      aria-labelledby="about-heading"
    >
      <div className="container">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">

          {/* ── LEFT: HEADLINE + COPY ──────────────────────── */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="type-label mb-8">ABOUT TIDY UP</p>
              <h2
                id="about-heading"
                className="type-h1 text-[#173F35]"
              >
                CLEANING<br />SHOULD BE<br />SIMPLE.
              </h2>
            </div>

            <div className="space-y-7 max-w-md border-t border-[rgba(32,37,34,0.12)] pt-12">
              <p className="type-body">
                Tidy Up is a Sri Lankan cleaning company built around a simple idea: professional cleaning should be easier to understand, easier to request and easier to trust.
              </p>
              <p className="type-body">
                We work across homes, businesses and properties, providing cleaning services based on what each space actually needs.
              </p>
            </div>

            <div className="hidden md:block">
              <Link href="/quote" className="btn btn-primary">
                GET A QUOTE →
              </Link>
            </div>
          </div>

          {/* ── RIGHT: PHOTOGRAPH ──────────────────────────── */}
          <div className="lg:col-span-7 relative">
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: "4 / 3" }}
            >
              <Image
                src="/images/hero.png"
                alt="A professionally cleaned, well-maintained Sri Lankan home interior"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
