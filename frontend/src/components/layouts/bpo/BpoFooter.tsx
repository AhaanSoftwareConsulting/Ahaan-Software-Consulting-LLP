import { Link } from "react-router-dom";
import {
  EnvelopeSimpleIcon,
  PhoneCallIcon,
  MapPinIcon,
  LinkedinLogoIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
} from "@phosphor-icons/react";
import {
  BPO_BASE,
  BPO_EMAIL,
  LOGO_DARK,
  PHONE_IN,
  PHONE_US,
  bpoServices,
} from "../../pages/bpo/data/bpoData";

const social = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/ahaansoftware", Icon: LinkedinLogoIcon },
  { name: "Facebook", url: "https://www.facebook.com/ahaansoftwareconsulting", Icon: FacebookLogoIcon },
  { name: "Instagram", url: "https://www.instagram.com/ahaansoftware", Icon: InstagramLogoIcon },
];

const heading = "text-lg font-semibold text-white";
const linkCls = "text-gray-300 transition hover:text-[#E6B33C]";

export const BpoFooter = () => (
  <footer className="border-t border-[#CE8827]/30 bg-black">
    <div className="mx-auto max-w-[1600px] px-4 py-14 lg:px-6 2xl:px-10">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1.3fr_1fr_1.4fr]">
        {/* About */}
        <div>
          <img src={LOGO_DARK} alt="Ahaan Software Consulting" className="h-12 w-auto object-contain" />
          <p className="mt-5 max-w-sm leading-relaxed text-gray-300">
            Ahaan Software Consulting provides flexible business process outsourcing and
            contact centre solutions to businesses, campaign owners and outsourcing companies,
            delivered by dedicated project teams from Kolkata, India.
          </p>
          <p className="mt-4 font-medium text-[#E6B33C]">
            Your Campaigns. Our People. Shared Growth.
          </p>
          <div className="mt-6 flex gap-3">
            {social.map(({ name, url, Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#E6B33C] transition hover:bg-[#CE8827] hover:text-black"
              >
                <Icon size={20} weight="fill" />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className={heading}>BPO services</h3>
          <div className="mt-3 h-[2px] w-16 bg-[#E6B33C]" />
          <ul className="mt-6 space-y-3">
            {bpoServices.map((s) => (
              <li key={s.slug}>
                <Link to={`${BPO_BASE}/services/${s.slug}`} className={linkCls}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className={heading}>Quick links</h3>
          <div className="mt-3 h-[2px] w-16 bg-[#E6B33C]" />
          <ul className="mt-6 space-y-3">
            <li><Link to={BPO_BASE} className={linkCls}>BPO &amp; Services</Link></li>
            <li><Link to={`${BPO_BASE}/services`} className={linkCls}>All Services</Link></li>
            <li><Link to={`${BPO_BASE}/contact`} className={linkCls}>Contact</Link></li>
            <li><a href="/" className={linkCls}>Ahaan main website</a></li>
            <li><a href="/policy/privacy-policy" className={linkCls}>Privacy Policy</a></li>
            <li><a href="/policy/terms-conditions" className={linkCls}>Terms &amp; Conditions</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className={heading}>Contact info</h3>
          <div className="mt-3 h-[2px] w-16 bg-[#E6B33C]" />
          <ul className="mt-6 space-y-5 text-gray-300">
            <li className="flex items-start gap-3">
              <MapPinIcon size={22} weight="fill" className="mt-0.5 shrink-0 text-[#E6B33C]" />
              <span className="leading-relaxed">
                UNIT 311, Arch Square, X2, EP Block, Sector V, Bidhannagar, Kolkata, West Bengal 700091
              </span>
            </li>
            <li className="flex items-start gap-3">
              <PhoneCallIcon size={22} weight="fill" className="mt-0.5 shrink-0 text-[#E6B33C]" />
              <span className="flex flex-col">
                <a href={PHONE_US.href} className={linkCls}>{PHONE_US.label}</a>
                <a href={PHONE_IN.href} className={linkCls}>{PHONE_IN.label}</a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <EnvelopeSimpleIcon size={22} weight="fill" className="mt-0.5 shrink-0 text-[#E6B33C]" />
              <a href={`mailto:${BPO_EMAIL}`} className={linkCls}>{BPO_EMAIL}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div className="border-t border-gray-800">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-6 text-center text-sm text-gray-400 lg:flex-row lg:justify-between lg:px-6 lg:text-left 2xl:px-10">
        <p>
          © 2026 <span className="font-semibold text-[#E6B33C]">Ahaan Software Consulting LLP.</span>{" "}
          All Rights Reserved.
        </p>
        <p>
          Campaigns are delivered under client instructions and subject to applicable regulation.
        </p>
      </div>
    </div>
  </footer>
);
