import { EnvelopeSimpleIcon, GlobeIcon } from "@phosphor-icons/react";
import { BPO_EMAIL, BPO_WEBSITE } from "../data/bpoData";
import { BpoEnquiryForm } from "./BpoEnquiryForm";

export const BpoEnquiry = () => (
  <section id="bpo-enquiry" className="scroll-mt-24 border-t border-[#CE8827]/30 bg-[#101010] py-20 md:py-28">
    <div className="mx-auto grid max-w-[1600px] gap-14 px-4 lg:grid-cols-[1fr_1.2fr] lg:px-6 2xl:px-10">
      <div>
        <p className="mb-3 text-sm font-semibold tracking-wide text-[#E6B33C]">
          Let's discuss your next campaign
        </p>
        <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold leading-tight md:text-4xl">
          Looking for a Reliable Offshore Delivery Partner?
        </h2>
        <div className="mt-5 h-[3px] w-20 bg-gradient-to-r from-[#C48A18] to-[#E6B33C]" />
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-300">
          <p>
            Whether you are a campaign owner, established contact centre, outsourcing company or
            agency looking to expand your delivery capacity, Ahaan Software Consulting would welcome
            the opportunity to discuss a potential partnership.
          </p>
          <p>
            Tell us about your campaign, operational requirements and expected volumes. Let's explore
            how we can work together.
          </p>
        </div>
        <ul className="mt-8 space-y-4">
          <li className="flex items-center gap-3">
            <EnvelopeSimpleIcon size={24} weight="fill" className="text-[#E6B33C]" />
            <a href={`mailto:${BPO_EMAIL}`} className="hover:text-[#E6B33C]">{BPO_EMAIL}</a>
          </li>
          <li className="flex items-center gap-3">
            <GlobeIcon size={24} weight="fill" className="text-[#E6B33C]" />
            <a href={`https://${BPO_WEBSITE}`} className="hover:text-[#E6B33C]">{BPO_WEBSITE}</a>
          </li>
        </ul>
      </div>

      <div className="border border-white/10 bg-[#161616] p-8 md:p-10">
        <h3 className="font-['Poppins',sans-serif] text-2xl font-semibold">Discuss Your BPO Campaign</h3>
        <p className="mb-7 mt-2 text-gray-300">
          Tell us about your outsourcing requirements. Our team will review your enquiry and get in touch.
        </p>
        <BpoEnquiryForm />
      </div>
    </div>
  </section>
);
