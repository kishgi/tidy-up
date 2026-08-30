import { CheckCircle2, ShieldCheck, MapPin, Sparkles } from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Transparent Quotations",
    description: "Scope and pricing confirmed before work begins. No unexpected costs.",
  },
  {
    icon: CheckCircle2,
    title: "Structured Checklist",
    description: "Every clean follows room-by-room standards so nothing gets overlooked.",
  },
  {
    icon: Sparkles,
    title: "Customer Inspection",
    description: "You check and approve the completed work before payment.",
  },
  {
    icon: MapPin,
    title: "Islandwide Reach",
    description: "Serving homes, offices and commercial premises across Sri Lanka.",
  },
];

export default function QuickTrust() {
  return (
    <section className="bg-white border-b border-[rgba(23,63,53,0.06)] py-8 md:py-10">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F8F7F2]/60 border border-[rgba(23,63,53,0.06)]"
              >
                <div className="w-9 h-9 rounded-lg bg-[#173F35]/10 text-[#173F35] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-5 h-5 stroke-[1.75]" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#173F35] mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#202522]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
