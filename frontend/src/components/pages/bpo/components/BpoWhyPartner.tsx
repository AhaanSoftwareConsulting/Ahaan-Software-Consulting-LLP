import { SectionHeading } from "./SectionHeading";
import {
  SHOW_EXPERIENCE_ORGS,
  experienceOrgs,
  founder,
  whyPartner,
} from "../data/bpoData";

export const BpoWhyPartner = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF8] via-[#FBF5E8] to-[#F5EBD6] py-20 text-[#17130B] md:py-28">

    {/* Subtle Background Effects */}
    <div className="pointer-events-none absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[#E8C982]/10 blur-[130px]" />
    <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#D9B66B]/15 blur-[140px]" />

    <div className="relative mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">

      {/* Why Partner */}
      <div className="[&_h2]:!text-[#17130B] [&_p]:!text-[#6B6252] [&_span]:!text-[#A77B28]">
        <SectionHeading
          eyebrow="Why partner with Ahaan?"
          title="A Flexible Offshore Partnership Built Around Your Requirements"
        />
      </div>

      <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {whyPartner.map((w) => {
          const Icon = w.icon;

          return (
            <div
              key={w.title}
              className="group flex gap-5 rounded-xl border border-[#DCCBA5]/60 bg-gradient-to-br from-[#FFFEFA]/80 to-[#F8F0DF]/80 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A45A] hover:shadow-[0_10px_30px_rgba(140,105,40,0.10)]"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#E9D49E] to-[#D9B86D] text-[#493716] shadow-sm transition-transform duration-300 group-hover:scale-105">
                <Icon size={28} weight="light" />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#211B10]">
                  {w.title}
                </h3>

                <p className="mt-2 leading-relaxed text-[#6B6252]">
                  {w.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* UK Market Experience + Leadership */}
      <div className="mt-24 grid gap-14 lg:grid-cols-2">

        {/* UK Market Experience */}
        <div>
          <div className="[&_h2]:!text-[#17130B] [&_p]:!text-[#6B6252] [&_span]:!text-[#A77B28]">
            <SectionHeading
              eyebrow="UK market experience"
              title="Understanding the UK Market. Delivering from India."
            />
          </div>

          <div className="space-y-4 text-lg leading-relaxed text-[#6B6252]">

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
                    <li
                      key={o}
                      className="rounded-md border border-[#D6C49B] bg-gradient-to-r from-[#FFFEFA] to-[#F7F0E2] px-4 py-2 font-medium text-[#493B22] transition-all duration-300 hover:border-[#B99348] hover:shadow-sm"
                    >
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

        {/* Founder / Leadership Card */}
        <div className="rounded-2xl border border-[#DCCBA5] bg-gradient-to-br from-[#FFFEFA] via-[#FBF6EA] to-[#F4EBD8] p-8 shadow-[0_12px_40px_rgba(120,90,35,0.08)] md:p-10">

          <p className="mb-6 text-sm font-semibold tracking-wide text-[#A77B28]">
            Meet our leadership
          </p>

          {/* Founder Profile */}
          <div className="flex items-center gap-5">

            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E9D49E] to-[#CBA85F] text-2xl font-bold text-[#493716] shadow-sm"
              aria-hidden="true"
            >
              VJ
            </div>

            <div>
              <h3 className="font-['Poppins',sans-serif] text-2xl font-semibold text-[#211B10]">
                {founder.name}
              </h3>

              <p className="text-[#6B6252]">
                {founder.role}
              </p>

              <p className="text-sm font-medium text-[#A77B28]">
                {founder.tag}
              </p>
            </div>

          </div>

          {/* Founder Bio */}
          <div className="mt-6 space-y-4 leading-relaxed text-[#6B6252]">
            {founder.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* Experience Areas */}
          <h4 className="mt-7 font-semibold text-[#211B10]">
            Areas of experience
          </h4>

          <ul className="mt-3 flex flex-wrap gap-2">
            {founder.areas.map((a) => (
              <li
                key={a}
                className="rounded-md border border-[#DFD1B3]/70 bg-gradient-to-r from-[#FFFEFA] to-[#F7F0E2] px-3 py-1.5 text-sm text-[#493B22] transition-all duration-300 hover:border-[#B99348]"
              >
                {a}
              </li>
            ))}
          </ul>

        </div>
      </div>
    </div>
  </section>
);