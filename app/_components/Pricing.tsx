import Link from "next/link";

const factors = [
  "Property size and layout",
  "Condition of the space",
  "Location across Sri Lanka",
  "Services required",
  "Photos and additional requirements",
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="section bg-[#F8F7F2] border-t border-[rgba(32,37,34,0.12)]"
      aria-labelledby="pricing-heading"
    >
      <div className="container">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* ── LEFT ───────────────────────────────────────────── */}
          <div className="lg:col-span-6">
            <p className="type-label mb-3">PRICING</p>
            <h2 id="pricing-heading" className="type-h1 text-[#173F35]">
              NO TWO SPACES<br />ARE THE SAME.
            </h2>
          </div>

          {/* ── RIGHT ──────────────────────────────────────────── */}
          <div className="lg:col-span-6 space-y-8">
            <p className="type-body max-w-lg">
              The cost of any cleaning job depends on the specific nature of your space. Rather than show generic prices that don't apply to your property, we provide clear, tailored quotations.
            </p>

            <div>
              <p className="type-label mb-3">THE QUOTE DEPENDS ON:</p>
              <ul className="space-y-0 border-t border-[rgba(32,37,34,0.12)]">
                {factors.map((f) => (
                  <li
                    key={f}
                    className="flex items-center justify-between py-3.5 border-b border-[rgba(32,37,34,0.08)]"
                  >
                    <span className="text-sm font-medium text-[#202522]">{f}</span>
                    <span className="text-[#202522]/25" aria-hidden="true">—</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden md:block">
              <Link href="/quote" className="btn btn-primary">
                GET A QUOTE →
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
