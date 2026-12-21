import { Link } from "react-router-dom";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react";

import { BPO_BASE, bpoServices } from "../data/bpoData";
import { SectionHeading } from "./SectionHeading";

interface Props {
  showAll?: boolean;
  withHeading?: boolean;
}

export const BpoServices = ({
  showAll = false,
  withHeading = true,
}: Props) => (
  <section
    id="bpo-services"
    className="scroll-mt-24 bg-white py-20 md:py-28"
  >
    <div className="mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">

      {/* Section Heading */}
      {withHeading && (
        <div className="[&_h2]:!text-[#111111] [&_p]:!text-[#C48A18] [&_span]:!text-[#C48A18]">
          <SectionHeading
            eyebrow="Our BPO services"
            title="Flexible Outsourcing Solutions Designed Around Your Business"
          />
        </div>
      )}

      {/* Services Grid */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {bpoServices.map((s) => {
          const bullets = showAll
            ? s.bullets
            : s.bullets.slice(0, 4);

          return (
            <Link
              key={s.slug}
              to={`${BPO_BASE}/services/${s.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 border-t-2 border-t-[#CE8827] bg-[#131313] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#E6B33C] hover:bg-[#181818] hover:shadow-2xl"
            >

              {/* Service Image */}
              <div className="relative h-48 w-full overflow-hidden">

                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Golden Bottom Border */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E6B33C] transition-all duration-500 group-hover:w-full" />

              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-6 md:p-8">

                {/* Service Title */}
                <h3 className="font-['Poppins',sans-serif] text-xl font-semibold text-white transition-colors duration-300 group-hover:text-[#E6B33C]">
                  {s.title}
                </h3>

                {/* Short Description */}
                <p className="mt-2 leading-relaxed text-gray-400">
                  {s.short}
                </p>

                {/* Service Features */}
                <ul className="mt-5 space-y-2">

                  {bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-gray-200"
                    >
                      <CheckIcon
                        size={18}
                        weight="bold"
                        className="mt-1 shrink-0 text-[#E6B33C]"
                      />

                      <span>{b}</span>
                    </li>
                  ))}

                </ul>

                {/* Compliance Note */}
                {showAll && s.note && (
                  <p className="mt-5 text-sm italic leading-relaxed text-gray-400">
                    {s.note}
                  </p>
                )}

                {/* View Details */}
                <span className="mt-auto inline-flex items-center gap-2 pt-7 font-semibold text-[#E6B33C]">

                  View service details

                  <ArrowRightIcon
                    size={18}
                    weight="bold"
                    className="transition-transform duration-300 group-hover:translate-x-2"
                  />

                </span>

              </div>

            </Link>
          );
        })}

      </div>
    </div>
  </section>
);