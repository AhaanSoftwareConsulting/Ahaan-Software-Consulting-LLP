import { Link, useParams } from "react-router-dom";
import { ArrowRightIcon, CheckCircleIcon } from "@phosphor-icons/react";

import {
  BPO_BASE,
  bpoServices,
  deliverySteps,
  partnerTypes,
} from "./data/bpoData";

import { useBpoMeta } from "./hooks/useBpoMeta";
import { BpoPageHero } from "./components/BpoPageHero";
import { BpoCtaBand } from "./components/BpoCtaBand";

export const BpoServiceDetails = () => {
  const { slug } = useParams<{ slug: string }>();

  const service = bpoServices.find((s) => s.slug === slug);

  useBpoMeta(
    service
      ? `${service.title} | Ahaan BPO & Contact Centre`
      : "Service not found | Ahaan",
    service
      ? service.short
      : "BPO & contact centre services from Ahaan Software Consulting."
  );

  if (!service) {
    return (
      <BpoPageHero
        title="Service not found"
        subtitle="We could not find that service. Browse all of our BPO services instead."
        crumbs={[
          { label: "BPO & Services", to: BPO_BASE },
          { label: "All Services", to: `${BPO_BASE}/services` },
        ]}
      />
    );
  }

  const others = bpoServices.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Page Hero */}
      <BpoPageHero
        title={service.title}
        subtitle={service.short}
        crumbs={[
          { label: "BPO & Services", to: BPO_BASE },
          { label: "All Services", to: `${BPO_BASE}/services` },
          { label: service.title },
        ]}
      />

      {/* Service Details - Light Golden Background */}
      <section className="bg-gradient-to-br from-[#FFFDF8] via-[#FBF7ED] to-[#F8F0DF] py-16 text-[#17130B] md:py-24">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-4 lg:grid-cols-[2fr_1fr] lg:gap-14 lg:px-6 2xl:px-10">

          {/* Main Content */}
          <div>

            {/* Service Image */}
            <div className="group relative mb-10 overflow-hidden rounded-2xl border border-[#DCCBA5]/60 bg-[#F5EBD6] shadow-sm">
              <img
                src={service.image}
                alt={service.title}
                className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[380px] lg:h-[450px]"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <span className="inline-block rounded-full border border-[#E6B33C]/60 bg-black/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#F5CD68] backdrop-blur-sm">
                  Our BPO Services
                </span>

                <h2 className="mt-3 font-['Poppins',sans-serif] text-2xl font-semibold text-white sm:text-3xl">
                  {service.title}
                </h2>
              </div>
            </div>

            {/* Overview */}
            <div>
              <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold text-[#17130B]">
                Overview
              </h2>

              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#6B6252]">
                {service.overview}
              </p>
            </div>

            {/* What We Offer */}
            <div className="mt-12">
              <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold text-[#17130B]">
                What We Offer
              </h2>

              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 rounded-xl border border-[#DCCBA5]/60 bg-gradient-to-br from-[#FFFEFA] to-[#F8F0DF] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A45A] hover:shadow-md"
                  >
                    <CheckCircleIcon
                      size={22}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-[#B88728]"
                    />

                    <span className="text-[#493F2D]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Note */}
            {service.note && (
              <p className="mt-8 rounded-r-xl border-l-2 border-[#C48A18] bg-[#F8F0DF] p-5 italic leading-relaxed text-[#6B6252]">
                {service.note}
              </p>
            )}

            {/* Who We Work With */}
            <div className="mt-12">
              <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold text-[#17130B]">
                Who We Work With
              </h2>

              <ul className="mt-5 space-y-4">
                {partnerTypes.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 text-[#514735]"
                  >
                    <span
                      className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#C48A18]"
                      aria-hidden="true"
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* How We Deliver */}
            <div className="mt-12">
              <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold text-[#17130B]">
                How We Deliver
              </h2>

              <ol className="mt-6 space-y-5">
                {deliverySteps.map((s, i) => (
                  <li
                    key={s.title}
                    className="flex gap-5 border-t border-[#DCCBA5] pt-5"
                  >
                    <span className="w-16 shrink-0 font-['Poppins',sans-serif] text-sm font-semibold text-[#A77B28]">
                      Step {i + 1}
                    </span>

                    <div>
                      <h3 className="font-semibold text-[#211B10]">
                        {s.title}
                      </h3>

                      <p className="mt-1 leading-relaxed text-[#6B6252]">
                        {s.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">

            {/* Campaign CTA */}
            <div className="rounded-2xl border border-[#DCCBA5] bg-gradient-to-br from-[#FFFEFA] to-[#F5EBD6] p-7 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#A77B28]">
                Let's Work Together
              </span>

              <h3 className="mt-3 font-['Poppins',sans-serif] text-2xl font-semibold text-[#17130B]">
                Discuss Your Campaign
              </h3>

              <p className="mt-3 leading-relaxed text-[#6B6252]">
                Tell us about your requirements, volumes and timelines.
                Our team will help you find the right delivery model.
              </p>

              <Link
                to={`${BPO_BASE}/contact`}
                className="shine-btn relative mt-6 block overflow-hidden rounded-lg bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-6 py-3.5 text-center font-semibold text-black transition-all duration-300 hover:shadow-[0_0_25px_rgba(230,179,60,0.25)]"
              >
                <span className="flex items-center justify-center gap-2">
                  Discuss Your Campaign
                  <ArrowRightIcon size={18} weight="bold" />
                </span>
              </Link>
            </div>

            {/* Other Services */}
            <div className="rounded-2xl border border-[#DCCBA5] bg-gradient-to-br from-[#FFFEFA] to-[#F5EBD6] p-7 shadow-sm">
              <h3 className="font-['Poppins',sans-serif] text-xl font-semibold text-[#17130B]">
                Other Services
              </h3>

              <ul className="mt-4 divide-y divide-[#DCCBA5]">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      to={`${BPO_BASE}/services/${o.slug}`}
                      className="group flex items-center justify-between gap-3 py-4 text-[#514735] transition-colors duration-300 hover:text-[#A77B28]"
                    >
                      <span>{o.title}</span>

                      <ArrowRightIcon
                        size={17}
                        className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </aside>
        </div>
      </section>

      {/* Bottom CTA */}
      <BpoCtaBand />
    </>
  );
};