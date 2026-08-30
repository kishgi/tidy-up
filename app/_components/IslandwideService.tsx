import { MapPin, Info } from "lucide-react";

const locations = [
  "Colombo",
  "Kandy",
  "Galle",
  "Negombo",
  "Jaffna",
  "Kurunegala",
  "Anuradhapura",
  "Matara",
  "Batticaloa",
  "Trincomalee",
  "Ratnapura",
  "Badulla",
];

export default function IslandwideService() {
  return (
    <section
      id="islandwide"
      className="section bg-[#173F35] relative overflow-hidden"
      style={{ backgroundColor: "#173F35", color: "#FFFFFF" }}
      aria-labelledby="islandwide-heading"
    >
      {/* Subtle decorative glow */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-[#7FA69A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Text Info */}
          <div className="lg:col-span-6">
            <div
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-4"
              style={{ color: "#DCC9A3" }}
            >
              <MapPin className="w-4 h-4" style={{ color: "#7FA69A" }} />
              <span>Islandwide Coverage</span>
            </div>

            <h2
              id="islandwide-heading"
              className="font-extrabold mb-5"
              style={{
                fontSize: "clamp(2rem, 3.8vw, 3rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
              }}
            >
              Wherever you are in Sri Lanka, we're here to help.
            </h2>

            <p
              className="mb-8"
              style={{
                fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
                lineHeight: 1.7,
                color: "rgba(248, 247, 242, 0.95)",
              }}
            >
              Tidy Up provides professional cleaning services across Sri Lanka,
              bringing structured cleaning standards and dependable care to your
              home or business.
            </p>

            {/* Note text */}
            <div
              className="flex items-start gap-2.5 text-xs border-t border-white/15 pt-4"
              style={{ color: "rgba(248, 247, 242, 0.85)", lineHeight: 1.6 }}
            >
              <Info
                className="w-4 h-4 flex-shrink-0 mt-0.5"
                style={{ color: "#7FA69A" }}
              />
              <span>
                <strong style={{ color: "#DCC9A3" }}>Note:</strong> Service
                availability may vary by location and service type. Share your
                location when requesting a quote to confirm availability.
              </span>
            </div>
          </div>

          {/* Right Column: Key Operational Areas (Clean Unboxed Grid) */}
          <div className="lg:col-span-6 pt-2">
            <div className="mb-6 pb-3 border-b border-white/15 flex items-center justify-between">
              <h3
                className="font-bold text-sm tracking-widest uppercase"
                style={{ color: "#DCC9A3" }}
              >
                Key Operational Areas
              </h3>
              <span
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "#7FA69A" }}
              >
                Sri Lanka
              </span>
            </div>

            {/* Grid of Cities without boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 mb-6">
              {locations.map((city) => (
                <div
                  key={city}
                  className="flex items-center gap-2 text-sm font-medium"
                  style={{ color: "#FFFFFF" }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: "#7FA69A" }}
                  />
                  <span>{city}</span>
                </div>
              ))}
            </div>

            <p
              className="text-xs pt-4 border-t border-white/15"
              style={{ color: "rgba(248, 247, 242, 0.75)" }}
            >
              + and surrounding regions across all provinces.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
