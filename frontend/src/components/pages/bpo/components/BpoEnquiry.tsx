import { EnvelopeSimpleIcon, GlobeIcon } from "@phosphor-icons/react";

import { BPO_EMAIL, BPO_WEBSITE } from "../data/bpoData";
import { BpoEnquiryForm } from "./BpoEnquiryForm";

export const BpoEnquiry = () => (
  <section
    id="bpo-enquiry"
    className="relative scroll-mt-24 overflow-hidden border-t border-[#DCCBA5]/60 bg-gradient-to-br from-[#FFFDF8] via-[#FBF7ED] to-[#F5EBD8] py-20 text-[#17130B] md:py-28"
  >

    {/* Background Decorative Effects */}
    <div className="pointer-events-none absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[#E8C982]/10 blur-[130px]" />
    <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#D9B66B]/15 blur-[140px]" />

    <div className="relative mx-auto grid max-w-[1600px] gap-14 px-4 lg:grid-cols-[1fr_1.2fr] lg:px-6 2xl:px-10">

      {/* Left Content */}
      <div>

        <p className="mb-3 text-sm font-semibold tracking-wide text-[#A77B28]">
          Let's discuss your next campaign
        </p>

        <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold leading-tight text-[#17130B] md:text-4xl">
          Looking for a Reliable Offshore Delivery Partner?
        </h2>

        <div className="mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#C48A18] to-[#E6B33C]" />

        <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#6B6252]">
          <p>
            Whether you are a campaign owner, established contact centre,
            outsourcing company or agency looking to expand your delivery
            capacity, Ahaan Software Consulting would welcome the opportunity
            to discuss a potential partnership.
          </p>

          <p>
            Tell us about your campaign, operational requirements and expected
            volumes. Let's explore how we can work together.
          </p>
        </div>

        {/* Contact Information */}
        <ul className="mt-8 space-y-5">

          <li className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#E9D49E] to-[#D9B86D] text-[#493716]">
              <EnvelopeSimpleIcon size={22} weight="fill" />
            </div>

            <a
              href={`mailto:${BPO_EMAIL}`}
              className="break-all text-[#514735] transition-colors duration-300 hover:text-[#A77B28]"
            >
              {BPO_EMAIL}
            </a>
          </li>

          <li className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#E9D49E] to-[#D9B86D] text-[#493716]">
              <GlobeIcon size={22} weight="fill" />
            </div>

            <a
              href={`https://${BPO_WEBSITE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-[#514735] transition-colors duration-300 hover:text-[#A77B28]"
            >
              {BPO_WEBSITE}
            </a>
          </li>

        </ul>
      </div>

      {/* Right Enquiry Form */}
      <div className="rounded-2xl border border-[#DCCBA5] bg-gradient-to-br from-[#FFFEFA] via-[#FBF6EA] to-[#F4EBD8] p-7 shadow-[0_12px_40px_rgba(120,90,35,0.08)] md:p-10">

        <p className="text-sm font-semibold uppercase tracking-widest text-[#A77B28]">
          Start a conversation
        </p>

        <h3 className="mt-3 font-['Poppins',sans-serif] text-2xl font-semibold text-[#17130B]">
          Discuss Your BPO Campaign
        </h3>

        <p className="mb-7 mt-2 leading-relaxed text-[#6B6252]">
          Tell us about your outsourcing requirements. Our team will review
          your enquiry and get in touch.
        </p>

        <BpoEnquiryForm />

      </div>

    </div>
  </section>
);