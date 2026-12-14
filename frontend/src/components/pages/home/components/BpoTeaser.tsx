import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { BPO_BASE, heroChips } from "../../bpo/data/bpoData";

/** Insert in HomeComponent right after the main technology services section. */
export const BpoTeaser = () => (
  <section className="relative overflow-hidden bg-[#0e0e0e] py-16 text-white md:py-24">
    <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#CE8827]/20 blur-[120px]" />
    <div className="relative mx-auto grid max-w-[1600px] items-center gap-10 px-4 lg:grid-cols-[1.4fr_1fr] lg:px-6 2xl:px-10">
      <div>
        <p className="mb-3 text-sm font-semibold tracking-wide text-[#E6B33C]">New division</p>
        <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold leading-tight md:text-5xl">
          BPO &amp; Contact Centre Solutions
        </h2>
        <p className="mt-4 text-xl font-medium text-[#E6B33C]">
          Your Trusted Offshore Delivery Partner from India.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-300">
          Helping UK and international businesses expand their campaign delivery capacity through
          flexible offshore teams.
        </p>
        <Link
          to={BPO_BASE}
          className="shine-btn relative mt-8 inline-flex items-center gap-2 overflow-hidden bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-8 py-4 font-semibold text-black transition hover:-translate-y-0.5"
        >
          Explore BPO services
          <ArrowRightIcon size={18} weight="bold" />
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-4">
        {heroChips.map((c) => (
          <li key={c} className="border border-[#CE8827]/40 bg-[#151515] p-5 text-lg font-medium">
            {c}
          </li>
        ))}
      </ul>
    </div>
  </section>
);
