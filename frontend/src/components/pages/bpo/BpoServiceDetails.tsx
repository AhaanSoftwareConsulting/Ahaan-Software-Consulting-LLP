import { Link, useParams } from "react-router-dom";
import { ArrowRightIcon, CheckCircleIcon } from "@phosphor-icons/react";
import { BPO_BASE, bpoServices, deliverySteps, partnerTypes } from "./data/bpoData";
import { useBpoMeta } from "./hooks/useBpoMeta";
import { BpoPageHero } from "./components/BpoPageHero";
import { BpoCtaBand } from "./components/BpoCtaBand";

export const BpoServiceDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = bpoServices.find((s) => s.slug === slug);

  useBpoMeta(
    service ? `${service.title} | Ahaan BPO & Contact Centre` : "Service not found | Ahaan",
    service ? service.short : "BPO & contact centre services from Ahaan Software Consulting.",
  );

  if (!service) {
    return (
      <BpoPageHero
        title="Service not found"
        subtitle="We could not find that service. Browse all of our BPO services instead."
        crumbs={[{ label: "BPO & Services", to: BPO_BASE }, { label: "All Services", to: `${BPO_BASE}/services` }]}
      />
    );
  }

  const Icon = service.icon;
  const others = bpoServices.filter((s) => s.slug !== service.slug);

  return (
    <>
      <BpoPageHero
        title={service.title}
        subtitle={service.short}
        crumbs={[
          { label: "BPO & Services", to: BPO_BASE },
          { label: "All Services", to: `${BPO_BASE}/services` },
          { label: service.title },
        ]}
      />

      <section className="bg-[#0b0b0b] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-4 lg:grid-cols-[2fr_1fr] lg:px-6 2xl:px-10">
          {/* Main content */}
          <div>
            <Icon size={48} weight="light" className="text-[#E6B33C]" />
            <h2 className="mt-5 font-['Poppins',sans-serif] text-3xl font-semibold">Overview</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-300">{service.overview}</p>

            <h2 className="mt-12 font-['Poppins',sans-serif] text-3xl font-semibold">What we offer</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 border border-white/10 bg-[#131313] p-4">
                  <CheckCircleIcon size={22} weight="fill" className="mt-0.5 shrink-0 text-[#E6B33C]" />
                  <span className="text-gray-100">{b}</span>
                </li>
              ))}
            </ul>

            {service.note && (
              <p className="mt-6 border-l-2 border-[#CE8827] pl-4 italic text-gray-300">{service.note}</p>
            )}

            <h2 className="mt-12 font-['Poppins',sans-serif] text-3xl font-semibold">Who we work with</h2>
            <ul className="mt-5 space-y-3">
              {partnerTypes.map((p) => (
                <li key={p} className="flex items-start gap-3 text-gray-200">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#E6B33C]" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-['Poppins',sans-serif] text-3xl font-semibold">How we deliver</h2>
            <ol className="mt-6 space-y-5">
              {deliverySteps.map((s, i) => (
                <li key={s.title} className="flex gap-5 border-t border-white/10 pt-5">
                  <span className="w-16 shrink-0 font-['Poppins',sans-serif] text-sm font-semibold text-[#E6B33C]">
                    Step {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1 text-gray-300">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <div className="border border-[#CE8827]/50 bg-[#141414] p-7">
              <h3 className="font-['Poppins',sans-serif] text-xl font-semibold">Discuss your campaign</h3>
              <p className="mt-3 text-gray-300">
                Tell us about your requirements, volumes and timelines.
              </p>
              <Link
                to={`${BPO_BASE}/contact`}
                className="shine-btn relative mt-5 block overflow-hidden bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-6 py-3 text-center font-semibold text-black"
              >
                Discuss Your Campaign
              </Link>
            </div>

            <div className="border border-white/10 bg-[#131313] p-7">
              <h3 className="text-lg font-semibold">Other services</h3>
              <ul className="mt-4 divide-y divide-white/10">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      to={`${BPO_BASE}/services/${o.slug}`}
                      className="group flex items-center justify-between py-3 text-gray-200 transition hover:text-[#E6B33C]"
                    >
                      {o.title}
                      <ArrowRightIcon size={16} className="transition group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <BpoCtaBand />
    </>
  );
};
