import { Link } from "react-router-dom";
import { BPO_BASE } from "../data/bpoData";

interface Props {
  title?: string;
  text?: string;
  label?: string;
}

export const BpoCtaBand = ({
  title = "Looking for a reliable offshore delivery partner?",
  text = "Tell us about your campaign, operational requirements and expected volumes.",
  label = "Discuss Your Campaign",
}: Props) => (
  <section className="border-y border-[#CE8827]/30 bg-[#141414]">
    <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-4 py-12 lg:flex-row lg:items-center lg:px-6 2xl:px-10">
      <div>
        <h2 className="font-['Poppins',sans-serif] text-2xl font-semibold md:text-3xl">{title}</h2>
        <p className="mt-2 text-gray-300">{text}</p>
      </div>
      <Link
        to={`${BPO_BASE}/contact`}
        className="shine-btn relative shrink-0 overflow-hidden bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-8 py-3.5 font-semibold text-black transition hover:-translate-y-0.5"
      >
        {label}
      </Link>
    </div>
  </section>
);
