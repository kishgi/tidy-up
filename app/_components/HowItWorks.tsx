const steps = [
  {
    num: "01",
    title: "Tell us what you need.",
    body:  "Share your location, space type and cleaning requirements through our quote form or WhatsApp.",
  },
  {
    num: "02",
    title: "We review your request.",
    body:  "We understand the job and determine whether an on-site inspection is required.",
  },
  {
    num: "03",
    title: "Inspection when needed.",
    body:  "For certain jobs we visit the space to confirm the exact scope before providing a quotation.",
  },
  {
    num: "04",
    title: "Get your quotation.",
    body:  "You receive a clear, itemised quotation. No hidden costs.",
  },
  {
    num: "05",
    title: "We clean.",
    body:  "Our team arrives at the agreed time and completes the work.",
  },
  {
    num: "06",
    title: "You inspect.",
    body:  "You check the completed work before we leave.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section bg-[#FFFFFF] border-t border-[rgba(32,37,34,0.12)]"
      aria-labelledby="hiw-heading"
    >
      <div className="container">

        {/* ── HEADER ─────────────────────────────────────────── */}
        <div className="mb-10 max-w-xl">
          <p className="type-label mb-3">THE PROCESS</p>
          <h2 id="hiw-heading" className="type-h1 text-[#173F35]">
            SIMPLE FROM<br />START TO FINISH.
          </h2>
        </div>

        {/* ── STEPS ──────────────────────────────────────────── */}
        <div className="border-t border-[rgba(32,37,34,0.12)]">
          {steps.map((step) => (
            <div
              key={step.num}
              className="grid grid-cols-12 gap-8 py-6 border-b border-[rgba(32,37,34,0.12)] group"
            >
              {/* Number */}
              <div className="col-span-2 sm:col-span-1">
                <span
                  className="font-mono text-xs font-bold tracking-widest"
                  style={{ color: "rgba(32,37,34,0.3)" }}
                >
                  {step.num}
                </span>
              </div>

              {/* Title */}
              <div className="col-span-10 sm:col-span-4 lg:col-span-4">
                <h3 className="type-h3 text-[#202522] group-hover:text-[#173F35] transition-colors">
                  {step.title}
                </h3>
              </div>

              {/* Body */}
              <div className="col-span-12 sm:col-span-7 lg:col-span-7">
                <p className="type-body leading-relaxed">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
