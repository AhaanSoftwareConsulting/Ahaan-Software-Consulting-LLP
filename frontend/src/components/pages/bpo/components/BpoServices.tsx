import { Link } from "react-router-dom";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react";
import { BPO_BASE, bpoServices } from "../data/bpoData";
import { SectionHeading } from "./SectionHeading";

interface Props {
  /** true on the All Services page: show every bullet and compliance note */
  showAll?: boolean;
  withHeading?: boolean;
}

export const BpoServices = ({ showAll = false, withHeading = true }: Props) => (
  <section id="bpo-services" className="scroll-mt-24 bg-[#0b0b0b] py-20 md:py-28">
    <div className="mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">
      {withHeading && (
        <SectionHeading
          eyebrow="Our BPO services"
          title="Flexible Outsourcing Solutions Designed Around Your Business"
        />
      )}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {bpoServices.map((s) => {
          const Icon = s.icon;
          const bullets = showAll ? s.bullets : s.bullets.slice(0, 4);
          return (
            <Link
              key={s.slug}
              to={`${BPO_BASE}/services/${s.slug}`}
              className="group flex flex-col border border-white/10 border-t-2 border-t-[#CE8827] bg-[#131313] p-8 transition hover:border-[#E6B33C] hover:bg-[#181818]"
            >
              <Icon size={40} weight="light" className="text-[#E6B33C]" />
              <h3 className="mt-5 font-['Poppins',sans-serif] text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-gray-400">{s.short}</p>

              <ul className="mt-5 space-y-2">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-gray-200">
                    <CheckIcon size={18} weight="bold" className="mt-1 shrink-0 text-[#E6B33C]" />
                    {b}
                  </li>
                ))}
              </ul>

              {showAll && s.note && (
                <p className="mt-5 text-sm italic text-gray-400">{s.note}</p>
              )}

              <span className="mt-auto inline-flex items-center gap-2 pt-7 font-semibold text-[#E6B33C]">
                View service details
                <ArrowRightIcon size={18} weight="bold" className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);
