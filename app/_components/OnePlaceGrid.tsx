import Link from "next/link";
import {
  Home,
  Building2,
  Building,
  Armchair,
  Bed,
  Wind,
  AppWindow,
  UtensilsCrossed,
  Bath,
  Grid,
  Hotel,
  Hammer,
} from "lucide-react";

const gridItems = [
  { label: "Home", icon: Home, desc: "Regular & Deep Cleaning" },
  { label: "Office", icon: Building2, desc: "Workplace & Commercial" },
  { label: "Apartment", icon: Building, desc: "Flats & Residencies" },
  { label: "Sofa", icon: Armchair, desc: "Upholstery & Fabric" },
  { label: "Mattress", icon: Bed, desc: "Sanitization & Care" },
  { label: "AC", icon: Wind, desc: "Filters & Airflow Clean" },
  { label: "Windows", icon: AppWindow, desc: "Glass & Fixtures" },
  { label: "Kitchen", icon: UtensilsCrossed, desc: "Countertops & Appliances" },
  { label: "Bathroom", icon: Bath, desc: "Tiles, Grout & Sanitaryware" },
  { label: "Carpet", icon: Grid, desc: "Rugs & Floor Fabric" },
  { label: "Airbnb", icon: Hotel, desc: "Short-Term Turnaround" },
  { label: "Post-Construction", icon: Hammer, desc: "Debris & Fine Dust Clean" },
];

export default function OnePlaceGrid() {
  return (
    <section
      className="section bg-white border-b border-[rgba(23,63,53,0.06)]"
      aria-labelledby="one-place-heading"
    >
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="label-sm mb-3">Complete Care Hub</p>
          <h2 id="one-place-heading" className="heading-xl mb-4 text-[#173F35]">
            One place. All your cleaning needs.
          </h2>
          <p className="body-lg text-[#202522]/80">
            From a quick home clean to a complete property deep clean, Tidy Up brings different cleaning services together under one trusted brand.
          </p>
        </div>

        {/* Visual Service Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-10">
          {gridItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={`/quote?service=${encodeURIComponent(item.label + " Cleaning")}`}
                className="group flex flex-col items-center text-center p-5 rounded-xl bg-[#F8F7F2] border border-[rgba(23,63,53,0.08)] hover:bg-[#173F35] hover:text-white transition-all duration-300 shadow-2xs hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-full bg-white group-hover:bg-white/10 text-[#173F35] group-hover:text-white flex items-center justify-center mb-3.5 transition-colors shadow-2xs">
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>
                <span className="font-bold text-sm text-[#173F35] group-hover:text-white mb-1 transition-colors">
                  {item.label}
                </span>
                <span className="text-[0.75rem] text-[#202522]/65 group-hover:text-white/80 transition-colors line-clamp-1">
                  {item.desc}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/quote"
            className="btn btn-secondary btn-md inline-flex items-center gap-2"
          >
            <span>Explore Quote Options</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
