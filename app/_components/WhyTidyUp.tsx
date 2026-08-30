const values = [
  {
    title: "ATTENTION TO DETAIL",
    body: "The areas that are easy to overlook matter too — corners, edges, fixtures and everything in between.",
  },
  {
    title: "CLEAR COMMUNICATION",
    body: "Know exactly what is happening and what is included before work begins.",
  },
  {
    title: "TAILORED SERVICE",
    body: "Every space has different requirements. We adapt to what your space actually needs.",
  },
  {
    title: "PROFESSIONAL APPROACH",
    body: "A structured experience from the first quote request through to the final inspection.",
  },
  {
    title: "CUSTOMER FIRST",
    body: "Your expectations and experience guide everything we do.",
  },
  {
    title: "ISLANDWIDE",
    body: "Cleaning services available across Sri Lanka — from Colombo to Jaffna, Galle and beyond.",
  },
];

export default function WhyTidyUp() {
  return (
    <section
      id="why-tidy-up"
      className="section bg-[#FFFFFF] border-t border-[rgba(32,37,34,0.12)]"
      aria-labelledby="why-heading"
    >
      <div className="container">

        {/* ── HEADER ─────────────────────────────────────────── */}
        <div className="mb-10 max-w-xl">
          <p className="type-label mb-3">WHY TIDY UP</p>
          <h2 id="why-heading" className="type-h1 text-[#173F35]">
            THE LITTLE<br />THINGS<br />MATTER.
          </h2>
        </div>

        {/* ── VALUES LIST ─────────────────────────────────────── */}
        <div className="border-t border-[rgba(32,37,34,0.12)]">
          {values.map((v) => (
            <div
              key={v.title}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 py-6 border-b border-[rgba(32,37,34,0.12)] group"
            >
              <div className="md:col-span-5">
                <h3
                  className="font-black text-base tracking-wide uppercase text-[#202522] group-hover:text-[#173F35] transition-colors"
                  style={{ letterSpacing: "0.04em" }}
                >
                  {v.title}
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="type-body">{v.body}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
