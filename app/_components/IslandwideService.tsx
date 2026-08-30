const locations = [
  "Colombo", "Negombo", "Kandy", "Galle",
  "Jaffna", "Kurunegala", "Anuradhapura", "Matara",
  "Batticaloa", "Trincomalee", "Ratnapura", "Badulla",
];

export default function IslandwideService() {
  return (
    <section
      id="locations"
      className="section bg-[#FFFFFF] border-t border-[rgba(32,37,34,0.12)]"
      aria-labelledby="islandwide-heading"
    >
      <div className="container">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">

          {/* ── LEFT: BIG HEADLINE ─────────────────────────── */}
          <div className="lg:col-span-7">
            <p className="type-label mb-8">WHERE WE WORK</p>
            <h2
              id="islandwide-heading"
              className="type-display text-[#173F35]"
              style={{ lineHeight: 0.92 }}
            >
              FROM<br />JAFFNA<br />TO GALLE.<br />
              <span className="text-[#202522]">WE&rsquo;RE<br />HERE<br />TO HELP.</span>
            </h2>
          </div>

          {/* ── RIGHT: COPY + LOCATIONS ─────────────────────── */}
          <div className="lg:col-span-5 space-y-14 lg:pt-12">
            <p className="type-body">
              Tidy Up provides cleaning services across Sri Lanka. Availability may vary depending on your location and the type of service required.
            </p>

            {/* Location run */}
            <div>
              <p className="type-label mb-6">EXAMPLE LOCATIONS</p>
              <p className="text-sm text-[#202522]/60 leading-relaxed">
                {locations.join(" · ")}
              </p>
              <p className="text-xs text-[#202522]/40 mt-4 italic">
                Don&rsquo;t see your area? Mention your location when requesting a quote.
              </p>
            </div>

            {/* Divider */}
            <div className="border-t border-[rgba(32,37,34,0.12)] pt-10">
              <p className="type-label">SERVICE AVAILABILITY</p>
              <p className="text-sm text-[#202522]/60 mt-2 leading-relaxed">
                Service availability may vary by location and service type.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
