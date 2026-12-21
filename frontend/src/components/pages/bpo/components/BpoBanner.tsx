import { Link } from "react-router-dom";
import { BPO_BASE, heroChips } from "../data/bpoData";

export const BpoBanner = () => (
  <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0b0b0b] pb-20 pt-32">

    {/* Background - Real BPO Call Centre Image */}
    <div className="absolute inset-0 overflow-hidden">
      <img
        src="https://images.pexels.com/photos/8867270/pexels-photo-8867270.jpeg?auto=compress&cs=tinysrgb&w=2000"
        alt="Professional Call Centre Agents Working with Headsets"
        className="h-full w-full scale-105 object-cover object-center blur-[4px]"
      />
    </div>

    {/* Dark Overlay */}
    <div className="pointer-events-none absolute inset-0 bg-black/50" />

    {/* Subtle Golden Gradient */}
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(206,136,39,0.18),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(230,179,60,0.08),transparent_50%)]" />

    {/* Main Content */}
    <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-14 px-4 lg:grid-cols-[1.35fr_1fr] lg:px-6 2xl:px-10">

      {/* Left Content */}
      <div>

        <p className="mb-5 text-sm font-semibold tracking-wide text-[#E6B33C]">
          BPO &amp; Contact Centre Solutions
        </p>

        <h1 className="font-['Poppins',sans-serif] text-3xl font-bold leading-[1.1] text-white sm:text-4xl xl:text-5xl">
          Your Trusted Offshore Delivery Partner from India
        </h1>

        <p className="mt-6 text-xl font-medium text-[#E6B33C]">
          Scale Your Operations. Expand Your Reach. Grow with Ahaan.
        </p>

        {/* Description */}
        <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-gray-100">

          <p>
            Ahaan Software Consulting provides flexible Business Process
            Outsourcing (BPO) and contact centre solutions to businesses,
            campaign owners and established outsourcing companies across
            the United Kingdom and international markets.
          </p>

          <p>
            With leadership experience in the UK BPO industry and exposure
            to international sales, survey and customer engagement campaigns,
            we understand the importance of quality, performance and reliable
            campaign execution.
          </p>

          <p>
            Based in Kolkata, India, we build dedicated project teams around
            your business requirements, campaign objectives and operational
            expectations.
          </p>

        </div>

        {/* Tagline */}
        <p className="mt-8 border-l-2 border-[#E6B33C] pl-4 text-lg font-semibold text-white">
          Your Campaigns. Our People. Shared Growth.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <Link
            to={`${BPO_BASE}/contact`}
            className="shine-btn relative overflow-hidden bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-8 py-4 text-center font-semibold text-black transition hover:-translate-y-0.5"
          >
            Discuss an Outsourcing Partnership
          </Link>

          <a
            href="#bpo-services"
            className="border border-[#E6B33C] px-8 py-4 text- rounded-full font-semibold text-[#E6B33C] transition hover:bg-[#E6B33C] hover:text-black"
          >
            Explore Our BPO Services
          </a>

        </div>

      </div>

      {/* Right Capability Panel */}
      <aside className="border border-[#CE8827]/40 bg-[#121212]/90 p-8 rounded-xl shadow-2xl backdrop-blur-md">

        <h2 className="font-['Poppins',sans-serif] text-xl font-semibold text-white">
          What we deliver
        </h2>

        <p className="mt-2 text-gray-400">
          Dedicated project teams built around your campaign requirements.
        </p>

        {/* Services List */}
        <ul className="mt-6 divide-y divide-white/10">

          {heroChips.map((c) => (
            <li
              key={c}
              className="flex items-center gap-3 py-4 text-lg text-white"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#E6B33C]"
                aria-hidden="true"
              />
              {c}
            </li>
          ))}

        </ul>

        {/* Locations */}
        <p className="mt-6 text-sm text-gray-400">
          UK · USA · Canada · International
        </p>

      </aside>

    </div>
  </section>
);