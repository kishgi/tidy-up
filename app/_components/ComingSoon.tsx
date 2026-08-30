const comingSoonServices = [
  { label: "Sofa Cleaning", icon: "🛋️" },
  { label: "Mattress Cleaning", icon: "🛏️" },
  { label: "AC Cleaning", icon: "❄️" },
  { label: "Carpet Cleaning", icon: "🏠" },
  { label: "Window Cleaning", icon: "🪟" },
  { label: "Airbnb Cleaning", icon: "🏡" },
];

export default function ComingSoon() {
  return (
    <section
      className="section-sm"
      style={{ backgroundColor: "var(--color-warm-white)" }}
      aria-labelledby="coming-soon-heading"
    >
      <div className="container">
        {/* Section header */}
        <div className="mb-8">
          <p className="label-sm mb-3">Coming soon</p>
          <h2 id="coming-soon-heading" className="heading-lg">
            More ways to care for your space.
          </h2>
          <p className="body-md mt-3 max-w-md">
            We're expanding. Here's what's on the way.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {comingSoonServices.map((service) => (
            <div
              key={service.label}
              className="flex flex-col items-center gap-3 p-4 rounded-xl border text-center"
              style={{
                backgroundColor: "var(--color-white)",
                borderColor: "rgba(23,63,53,0.08)",
              }}
            >
              <span className="text-2xl" aria-hidden="true" role="img">
                {service.icon}
              </span>
              <span
                className="text-sm font-medium leading-snug"
                style={{ color: "rgba(32,37,34,0.8)" }}
              >
                {service.label}
              </span>
              <span className="badge badge-coming-soon" style={{ fontSize: "0.65rem" }}>
                Coming Soon
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
