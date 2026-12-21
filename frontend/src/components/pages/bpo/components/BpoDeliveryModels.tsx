import { SectionHeading } from "./SectionHeading";
import {
  deliverySteps,
  markets,
  partnershipModels,
} from "../data/bpoData";

export const BpoDeliveryModels = () => (
  <div>

    {/* PART 1: DELIVERY MODEL - WHITE BACKGROUND */}
    <section className="bg-white py-20 text-[#111111] md:py-24">
      <div className="mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">

        <div className="[&_h2]:!text-[#111111] [&_p]:!text-gray-600 [&_span]:!text-[#C48A18]">
          <SectionHeading
            eyebrow="Our delivery model"
            title="Your Requirements. Our Dedicated Team."
            subtitle="We understand that every campaign has different requirements. Our delivery model is designed to provide flexibility."
          />
        </div>

        <ol className="grid gap-x-10 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
          {deliverySteps.map((s, i) => (
            <li
              key={s.title}
              className="rounded-xl border border-gray-200 border-t-2 border-t-[#CE8827] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E6B33C] hover:shadow-lg"
            >
              <span className="font-['Poppins',sans-serif] text-sm font-semibold text-[#C48A18]">
                Step {i + 1}
              </span>

              <h3 className="mt-2 text-xl font-semibold text-[#111111]">
                {s.title}
              </h3>

              <p className="mt-2 leading-relaxed text-gray-600">
                {s.text}
              </p>
            </li>
          ))}
        </ol>

      </div>
    </section>


    {/* PART 2: PARTNERSHIP MODELS - BLACK BACKGROUND */}
    <section className="bg-[#0b0b0b] py-20 text-white md:py-24">
      <div className="mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">

        <div className="[&_h2]:!text-white [&_p]:!text-gray-400 [&_span]:!text-[#E6B33C]">
          <SectionHeading
            eyebrow="Partnership models"
            title="Flexible Commercial Arrangements"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {partnershipModels.map((m) => (
            <div
              key={m.title}
              className="rounded-xl border border-white/10 border-t-2 border-t-[#CE8827] bg-[#171717] p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#E6B33C] hover:shadow-xl"
            >
              <h3 className="text-lg font-semibold text-white">
                {m.title}
              </h3>

              <p className="mt-3 leading-relaxed text-gray-400">
                {m.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>


    {/* PART 3: OUR MARKETS - WHITE BACKGROUND */}
    <section className="bg-white py-20 text-[#111111] md:py-24">
      <div className="mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">

        <div className="[&_h2]:!text-[#111111] [&_p]:!text-gray-600 [&_span]:!text-[#C48A18]">
          <SectionHeading
            eyebrow="Our markets"
            title="Supporting Businesses Across International Markets"
          />
        </div>

        <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {markets.map((m) => (
            <div
              key={m.name}
              className="rounded-xl border border-gray-200 border-l-4 border-l-[#CE8827] bg-white p-6 shadow-sm transition-all duration-300 hover:border-l-[#E6B33C] hover:shadow-md"
            >
              <dt className="text-xl font-semibold text-[#111111]">
                {m.name}
              </dt>

              <dd className="mt-2 leading-relaxed text-gray-600">
                {m.text}
              </dd>
            </div>
          ))}
        </dl>

      </div>
    </section>

  </div>
);