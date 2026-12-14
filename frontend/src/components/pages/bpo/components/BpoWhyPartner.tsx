import { SectionHeading } from "./SectionHeading";
import {
  SHOW_EXPERIENCE_ORGS,
  experienceOrgs,
  founder,
  whyPartner,
} from "../data/bpoData";

export const BpoWhyPartner = () => (
  <section className="bg-[#101010] py-20 md:py-28">
    <div className="mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">
      {/* Why partner */}
      <SectionHeading
        eyebrow="Why partner with Ahaan?"
        title="A Flexible Offshore Partnership Built Around Your Requirements"
      />
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {whyPartner.map((w) => {
          const Icon = w.icon;
          return (
            <div key={w.title} className="flex gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#CE8827]/15 text-[#E6B33C]">
                <Icon size={30} weight="light" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-300">{w.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* UK market experience + leadership */}
      <div className="mt-24 grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="UK market experience"
            title="Understanding the UK Market. Delivering from India."
          />
          <div className="space-y-4 text-lg leading-relaxed text-gray-300">
            <p>
              Our founder brings professional experience in the UK BPO industry, including exposure
              to UK survey and sales campaigns.
            </p>
            {SHOW_EXPERIENCE_ORGS && (
              <>
                <p>
                  Previous professional experience includes work associated with organisations and
                  campaigns involving:
                </p>
                <ul className="flex flex-wrap gap-3">
                  {experienceOrgs.map((o) => (
                    <li key={o} className="border border-[#CE8827]/50 px-4 py-2 font-medium text-white">
                      {o}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p>
              This background provides an understanding of UK campaign expectations, customer
              communication, sales processes and operational delivery.
            </p>
            <p>
              We aim to establish long-term partnerships with UK campaign owners, outsourcing
              companies, agencies and established contact centres.
            </p>
          </div>
        </div>

        <div className="border border-white/10 bg-[#161616] p-8 md:p-10">
          <p className="mb-6 text-sm font-semibold tracking-wide text-[#E6B33C]">Meet our leadership</p>
          <div className="flex items-center gap-5">
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#C48A18] to-[#E6B33C] text-2xl font-bold text-black"
              aria-hidden="true"
            >
              VJ
            </div>
            <div>
              <h3 className="font-['Poppins',sans-serif] text-2xl font-semibold">{founder.name}</h3>
              <p className="text-gray-300">{founder.role}</p>
              <p className="text-sm text-[#E6B33C]">{founder.tag}</p>
            </div>
          </div>
          <div className="mt-6 space-y-4 leading-relaxed text-gray-300">
            {founder.bio.map((p) => <p key={p}>{p}</p>)}
          </div>
          <h4 className="mt-7 font-semibold">Areas of experience</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {founder.areas.map((a) => (
              <li key={a} className="bg-white/5 px-3 py-1.5 text-sm text-gray-200">{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
