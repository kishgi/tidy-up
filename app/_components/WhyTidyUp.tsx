import {
  Sparkles,
  MessageSquareCheck,
  SlidersHorizontal,
  MapPin,
  Search,
  Layers,
} from "lucide-react";

const featureBlocks = [
  {
    id: "professional",
    title: "Professional Approach",
    description: "A structured approach to every cleaning job using room-by-room checklists.",
    icon: Sparkles,
  },
  {
    id: "communication",
    title: "Clear Communication",
    description: "Know exactly what is included and expected before any cleaning work begins.",
    icon: MessageSquareCheck,
  },
  {
    id: "tailored",
    title: "Tailored Service",
    description: "Cleaning requirements vary from space to space, so we adapt to your property.",
    icon: SlidersHorizontal,
  },
  {
    id: "islandwide",
    title: "Islandwide Reach",
    description: "Providing dependable residential and commercial cleaning across Sri Lanka.",
    icon: MapPin,
  },
  {
    id: "detail",
    title: "Attention to Detail",
    description: "We focus carefully on corners, fixtures, and areas that are easy to overlook.",
    icon: Search,
  },
  {
    id: "one-place",
    title: "One Place for Your Needs",
    description: "From everyday home cleaning to specialized sofa, carpet, and AC cleaning.",
    icon: Layers,
  },
];

export default function WhyTidyUp() {
  return (
    <section
      id="why-tidy-up"
      className="section bg-[#F8F7F2]"
      aria-labelledby="why-heading"
    >
      <div className="container">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="label-sm mb-3">Why Tidy Up</p>
          <h2 id="why-heading" className="heading-xl text-[#173F35] max-w-lg">
            More than just a cleaning service.
          </h2>
          <p className="body-lg mt-3 max-w-xl">
            We combine high cleaning standards with clear communication and islandwide accessibility.
          </p>
        </div>

        {/* Feature blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featureBlocks.map((block) => {
            const Icon = block.icon;
            return (
              <div
                key={block.id}
                className="p-6 rounded-xl bg-white border border-[rgba(23,63,53,0.08)] shadow-2xs hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-[#173F35]/10 text-[#173F35] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="heading-md mb-2">
                  {block.title}
                </h3>
                <p className="body-md text-sm text-[#202522]/75 leading-relaxed">
                  {block.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
