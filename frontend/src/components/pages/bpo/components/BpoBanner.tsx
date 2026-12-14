import { Link } from "react-router-dom";
import { BPO_BASE, heroChips } from "../data/bpoData";

export const BpoBanner = () => (
  <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0b0b0b] pb-20 pt-32">
    {/* Background: swap for a real contact-centre photo when available,
        e.g. <img src="/bpo/hero.webp" className="absolute inset-0 h-full w-full object-cover opacity-30" /> */}
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(206,136,39,0.28),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(230,179,60,0.10),transparent_50%)]" />
    <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />

    <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-14 px-4 lg:grid-cols-[1.35fr_1fr] lg:px-6 2xl:px-10">
      <div>
        <p className="mb-5 text-sm font-semibold tracking-wide text-[#E6B33C]">
          BPO &amp; Contact Centre Solutions
        </p>
        <h1 className="font-['Poppins',sans-serif] text-4xl font-semibold leading-[1.1] sm:text-5xl xl:text-6xl">
          Your Trusted Offshore Delivery Partner from India
        </h1>
        <p className="mt-6 text-xl font-medium text-[#E6B33C]">
          Scale Your Operations. Expand Your Reach. Grow with Ahaan.
        </p>

        <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-gray-300">
          <p>
            Ahaan Software Consulting provides flexible Business Process Outsourcing (BPO) and
            contact centre solutions to businesses, campaign owners and established outsourcing
            companies across the United Kingdom and international markets.
          </p>
          <p>
            With leadership experience in the UK BPO industry and exposure to international sales,
            survey and customer engagement campaigns, we understand the importance of quality,
            performance and reliable campaign execution.
          </p>
          <p>
            Based in Kolkata, India, we build dedicated project teams around your business
            requirements, campaign objectives and operational expectations.
          </p>
        </div>

        <p className="mt-8 border-l-2 border-[#E6B33C] pl-4 text-lg font-semibold">
          Your Campaigns. Our People. Shared Growth.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            to={`${BPO_BASE}/contact`}
            className="shine-btn relative overflow-hidden bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-8 py-4 text-center font-semibold text-black transition hover:-translate-y-0.5"
          >
            Discuss an Outsourcing Partnership
          </Link>
          <a
            href="#bpo-services"
            className="border border-[#E6B33C] px-8 py-4 text-center font-semibold text-[#E6B33C] transition hover:bg-[#E6B33C] hover:text-black"
          >
            Explore Our BPO Services
          </a>
        </div>
      </div>

      {/* Capability panel */}
      <aside className="border border-[#CE8827]/40 bg-[#121212]/80 p-8 backdrop-blur">
        <h2 className="font-['Poppins',sans-serif] text-xl font-semibold">What we deliver</h2>
        <p className="mt-2 text-gray-400">
          Dedicated project teams built around your campaign requirements.
        </p>
        <ul className="mt-6 divide-y divide-white/10">
          {heroChips.map((c) => (
            <li key={c} className="flex items-center gap-3 py-4 text-lg">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#E6B33C]" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-gray-400">
          UK · USA · Canada · International
        </p>
      </aside>
    </div>
  </section>
);
