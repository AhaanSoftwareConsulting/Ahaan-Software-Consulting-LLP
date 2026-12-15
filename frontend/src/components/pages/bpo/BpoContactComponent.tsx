import { Link } from "react-router-dom";
import {
  EnvelopeSimpleIcon,
  MapPinIcon,
  PhoneCallIcon,
} from "@phosphor-icons/react";

import {
  BPO_BASE,
  BPO_EMAIL,
  CALENDLY_URL,
  PHONE_IN,
  PHONE_US,
} from "./data/bpoData";

import { useBpoMeta } from "./hooks/useBpoMeta";
import { BpoPageHero } from "./components/BpoPageHero";
import { BpoEnquiryForm } from "./components/BpoEnquiryForm";

export const BpoContactComponent = () => {
  useBpoMeta(
    "Contact | UK BPO & Contact Centre Outsourcing | Ahaan",
    "Tell us about your campaign, operational requirements and expected volumes. Discuss a UK BPO and offshore contact centre partnership with Ahaan."
  );

  return (
    <>
      {/* Page Hero */}
      <BpoPageHero
        title="Let's discuss your next campaign"
        subtitle="Tell us about your campaign, operational requirements and expected volumes. Let's explore how we can work together."
        crumbs={[
          { label: "BPO & Services", to: BPO_BASE },
          { label: "Contact" },
        ]}
      />

      {/* Contact Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF8] via-[#FBF7ED] to-[#F5EBD8] py-16 text-[#17130B] md:py-24">

        {/* Background Decorative Effects */}
        <div className="pointer-events-none absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[#E8C982]/10 blur-[130px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#D9B66B]/15 blur-[140px]" />

        <div className="relative mx-auto grid max-w-[1600px] gap-14 px-4 lg:grid-cols-[1fr_1.4fr] lg:px-6 2xl:px-10">

          {/* Contact Information */}
          <div>

            <span className="text-sm font-semibold uppercase tracking-widest text-[#A77B28]">
              Get in touch
            </span>

            <h2 className="mt-3 font-['Poppins',sans-serif] text-3xl font-semibold text-[#17130B]">
              Contact Details
            </h2>

            <p className="mt-4 max-w-lg leading-relaxed text-[#6B6252]">
              Have a project in mind or looking for a reliable offshore
              outsourcing partner? Reach out to our team.
            </p>

            <ul className="mt-8 space-y-7">

              {/* Address */}
              <li className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E9D49E] to-[#D9B86D] text-[#493716]">
                  <MapPinIcon size={24} weight="fill" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#211B10]">
                    Our Office
                  </h3>

                  <span className="mt-1 block leading-relaxed text-[#6B6252]">
                    UNIT 311, Arch Square, X2, EP Block, Sector V,
                    Bidhannagar, Kolkata, West Bengal 700091
                  </span>
                </div>
              </li>

              {/* Phone */}
              <li className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E9D49E] to-[#D9B86D] text-[#493716]">
                  <PhoneCallIcon size={24} weight="fill" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#211B10]">
                    Phone Numbers
                  </h3>

                  <span className="mt-1 flex flex-col gap-2 text-[#6B6252]">
                    <a
                      href={PHONE_US.href}
                      className="transition-colors hover:text-[#A77B28]"
                    >
                      {PHONE_US.label}
                    </a>

                    <a
                      href={PHONE_IN.href}
                      className="transition-colors hover:text-[#A77B28]"
                    >
                      {PHONE_IN.label}
                    </a>
                  </span>
                </div>
              </li>

              {/* Email */}
              <li className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E9D49E] to-[#D9B86D] text-[#493716]">
                  <EnvelopeSimpleIcon size={24} weight="fill" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#211B10]">
                    Email Address
                  </h3>

                  <a
                    href={`mailto:${BPO_EMAIL}`}
                    className="mt-1 block break-all text-[#6B6252] transition-colors hover:text-[#A77B28]"
                  >
                    {BPO_EMAIL}
                  </a>
                </div>
              </li>

            </ul>

            {/* Discovery Call Button */}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shine-btn mt-9 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#C88F1D] to-[#E3AF39] px-7 py-3.5 font-semibold text-[#30230B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              Book a Discovery Call
            </a>

            {/* Main Contact Page */}
            <p className="mt-8 text-sm leading-relaxed text-[#6B6252]">
              Looking for website or software development instead?{" "}
              <Link
                to="/contact-us"
                className="font-semibold text-[#A77B28] underline decoration-[#C9A45A] underline-offset-4 transition-colors hover:text-[#79500D]"
              >
                Use our main contact page
              </Link>.
            </p>

          </div>

          {/* Enquiry Form */}
          <div className="rounded-2xl border border-[#DCCBA5] bg-gradient-to-br from-[#FFFEFA] via-[#FBF6EA] to-[#F4EBD8] p-7 shadow-[0_12px_40px_rgba(120,90,35,0.08)] md:p-10">

            <span className="text-sm font-semibold uppercase tracking-widest text-[#A77B28]">
              Start a conversation
            </span>

            <h2 className="mt-3 font-['Poppins',sans-serif] text-2xl font-semibold text-[#17130B] md:text-3xl">
              Discuss Your BPO Campaign
            </h2>

            <p className="mb-7 mt-3 leading-relaxed text-[#6B6252]">
              Tell us about your outsourcing requirements. Our team will
              review your enquiry and get in touch.
            </p>

            <BpoEnquiryForm />

          </div>

        </div>
      </section>
    </>
  );
};