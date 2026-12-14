import { SectionHeading } from "./SectionHeading";
import { deliverySteps, markets, partnershipModels } from "../data/bpoData";

export const BpoDeliveryModels = () => (
  <section className="bg-[#0b0b0b] py-20 md:py-28">
    <div className="mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">
      {/* Delivery model - a real sequence, so steps are numbered */}
      <SectionHeading
        eyebrow="Our delivery model"
        title="Your Requirements. Our Dedicated Team."
        subtitle="We understand that every campaign has different requirements. Our delivery model is designed to provide flexibility."
      />
      <ol className="grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {deliverySteps.map((s, i) => (
          <li key={s.title} className="border-t border-[#CE8827]/50 pt-5">
            <span className="font-['Poppins',sans-serif] text-sm font-semibold text-[#E6B33C]">
              Step {i + 1}
            </span>
            <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-gray-300">{s.text}</p>
          </li>
        ))}
      </ol>

      {/* Partnership models */}
      <div className="mt-24">
        <SectionHeading eyebrow="Partnership models" title="Flexible Commercial Arrangements" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {partnershipModels.map((m) => (
            <div key={m.title} className="border border-white/10 bg-[#131313] p-6 transition hover:border-[#E6B33C]">
              <h3 className="text-lg font-semibold">{m.title}</h3>
              <p className="mt-3 leading-relaxed text-gray-300">{m.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Markets */}
      <div className="mt-24">
        <SectionHeading eyebrow="Our markets" title="Supporting Businesses Across International Markets" />
        <dl className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {markets.map((m) => (
            <div key={m.name} className="border-l-2 border-[#CE8827] pl-5">
              <dt className="text-xl font-semibold">{m.name}</dt>
              <dd className="mt-2 leading-relaxed text-gray-300">{m.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
