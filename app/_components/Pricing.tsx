import Link from "next/link";
import { ArrowRight, HelpCircle, CheckCircle2 } from "lucide-react";

const pricingSteps = [
  {
    step: "1",
    title: "Understand requirements",
    desc: "We learn about your property type, rooms, and specific cleaning needs.",
  },
  {
    step: "2",
    title: "Review photos & details",
    desc: "Sharing photos of kitchen, bathrooms, or rooms helps us assess the condition.",
  },
  {
    step: "3",
    title: "Inspect when necessary",
    desc: "For larger or deep cleaning jobs, we visit the property in person before confirming.",
  },
  {
    step: "4",
    title: "Confirm the scope",
    desc: "We explain exactly what is included in the room-by-room checklist.",
  },
  {
    step: "5",
    title: "Provide final quotation",
    desc: "You receive a clear, upfront quote. Work begins only after you approve.",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="section bg-white border-b border-[rgba(23,63,53,0.06)]"
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="label-sm mb-3">Pricing Explanation</p>
            <h2 id="pricing-heading" className="heading-xl text-[#173F35] mb-5">
              Every space is different.
            </h2>

            <p className="body-lg text-[#202522]/85 mb-6">
              The cost depends on the size, condition, location and requirements of the space. We don't charge blind fixed rates without understanding what's involved.
            </p>

            <div className="p-5 rounded-2xl bg-[#F8F7F2] border border-[rgba(23,63,53,0.08)] mb-8 space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm text-[#173F35]">
                <HelpCircle className="w-4 h-4 text-[#7FA69A]" />
                <span>Why pricing varies:</span>
              </div>
              <ul className="space-y-2 text-xs text-[#202522]/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#173F35]" />
                  <span>Property square footage &amp; room count</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#173F35]" />
                  <span>Level of deep cleaning vs regular maintenance</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#173F35]" />
                  <span>Location &amp; accessibility across Sri Lanka</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#173F35]" />
                  <span>Specialized requests (sofa, mattress, AC, etc.)</span>
                </li>
              </ul>
            </div>

            <Link href="/quote" className="btn btn-primary btn-lg flex items-center gap-2 w-full sm:w-auto text-center justify-center">
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Column: 5 Step Quote Determination Roadmap */}
          <div className="lg:col-span-7 bg-[#F8F7F2] p-6 sm:p-8 rounded-2xl border border-[rgba(23,63,53,0.08)]">
            <h3 className="heading-md text-[#173F35] mb-6 font-bold">
              How we determine your quote
            </h3>

            <div className="space-y-4">
              {pricingSteps.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white border border-[rgba(23,63,53,0.06)] shadow-2xs"
                >
                  <div className="w-8 h-8 rounded-full bg-[#173F35] text-white flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#173F35] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#202522]/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
