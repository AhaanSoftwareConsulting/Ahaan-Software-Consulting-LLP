import { Link } from "react-router-dom";
import { EnvelopeSimpleIcon, MapPinIcon, PhoneCallIcon } from "@phosphor-icons/react";
import { BPO_BASE, BPO_EMAIL, CALENDLY_URL, PHONE_IN, PHONE_US } from "./data/bpoData";
import { useBpoMeta } from "./hooks/useBpoMeta";
import { BpoPageHero } from "./components/BpoPageHero";
import { BpoEnquiryForm } from "./components/BpoEnquiryForm";

export const BpoContactComponent = () => {
  useBpoMeta(
    "Contact | UK BPO & Contact Centre Outsourcing | Ahaan",
    "Tell us about your campaign, operational requirements and expected volumes. Discuss a UK BPO and offshore contact centre partnership with Ahaan.",
  );

  return (
    <>
      <BpoPageHero
        title="Let's discuss your next campaign"
        subtitle="Tell us about your campaign, operational requirements and expected volumes. Let's explore how we can work together."
        crumbs={[{ label: "BPO & Services", to: BPO_BASE }, { label: "Contact" }]}
      />

      <section className="bg-[#0b0b0b] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-4 lg:grid-cols-[1fr_1.4fr] lg:px-6 2xl:px-10">
          <div>
            <h2 className="font-['Poppins',sans-serif] text-2xl font-semibold">Contact details</h2>
            <ul className="mt-6 space-y-6 text-gray-300">
              <li className="flex gap-4">
                <MapPinIcon size={26} weight="fill" className="mt-0.5 shrink-0 text-[#E6B33C]" />
                <span className="leading-relaxed">
                  UNIT 311, Arch Square, X2, EP Block, Sector V, Bidhannagar, Kolkata, West Bengal 700091
                </span>
              </li>
              <li className="flex gap-4">
                <PhoneCallIcon size={26} weight="fill" className="mt-0.5 shrink-0 text-[#E6B33C]" />
                <span className="flex flex-col">
                  <a href={PHONE_US.href} className="hover:text-[#E6B33C]">{PHONE_US.label}</a>
                  <a href={PHONE_IN.href} className="hover:text-[#E6B33C]">{PHONE_IN.label}</a>
                </span>
              </li>
              <li className="flex gap-4">
                <EnvelopeSimpleIcon size={26} weight="fill" className="mt-0.5 shrink-0 text-[#E6B33C]" />
                <a href={`mailto:${BPO_EMAIL}`} className="hover:text-[#E6B33C]">{BPO_EMAIL}</a>
              </li>
            </ul>

            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block border border-[#E6B33C] px-6 py-3 font-semibold text-[#E6B33C] transition hover:bg-[#E6B33C] hover:text-black"
            >
              Book a discovery call
            </a>

            <p className="mt-8 text-sm text-gray-400">
              Looking for website or software development instead?{" "}
              <Link to="/contact-us" className="text-[#E6B33C] underline">Use our main contact page</Link>.
            </p>
          </div>

          <div className="border border-white/10 bg-[#161616] p-8 md:p-10">
            <h2 className="font-['Poppins',sans-serif] text-2xl font-semibold">Discuss Your BPO Campaign</h2>
            <p className="mb-7 mt-2 text-gray-300">
              Tell us about your outsourcing requirements. Our team will review your enquiry and get in touch.
            </p>
            <BpoEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
};
