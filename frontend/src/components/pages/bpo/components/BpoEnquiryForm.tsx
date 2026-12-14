import { useState } from "react";
import { toast } from "react-toastify";
import {
  BPO_EMAIL,
  campaignOptions,
  engagementOptions,
  marketOptions,
  teamSizeOptions,
} from "../data/bpoData";

const initial = {
  name: "",
  company: "",
  email: "",
  market: marketOptions[0],
  campaign: campaignOptions[0],
  teamSize: teamSizeOptions[1],
  engagement: "To be discussed",
  details: "",
  consent: false,
  website: "", // honeypot - real users never fill this
};

type FormState = typeof initial;

const field =
  "w-full border border-white/15 bg-[#1a1a1a] px-4 py-3 text-white placeholder:text-gray-500 outline-none transition focus:border-[#E6B33C] focus-visible:ring-1 focus-visible:ring-[#E6B33C]";
const label = "mb-2 block text-sm font-medium text-gray-200";

export const BpoEnquiryForm = () => {
  const [form, setForm] = useState<FormState>(initial);

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.website) return; // bot

    if (!form.name.trim() || !form.company.trim() || !form.email.includes("@")) {
      toast.error("Please enter your name, company and a valid business email.");
      return;
    }
    if (!form.consent) {
      toast.error("Please accept the privacy consent to continue.");
      return;
    }

    // TODO: replace this mailto fallback with your backend / CRM endpoint
    // (tag the lead category as "BPO" so it is tracked separately).
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Target market: ${form.market}`,
      `Campaign type: ${form.campaign}`,
      `Expected team size: ${form.teamSize}`,
      `Preferred engagement: ${form.engagement}`,
      "",
      form.details,
    ].join("\n");

    window.location.href = `mailto:${BPO_EMAIL}?subject=${encodeURIComponent(
      `BPO enquiry - ${form.company}`,
    )}&body=${encodeURIComponent(body)}`;

    toast.info("Opening your email app to send the enquiry.");
    setForm(initial);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bpo-name" className={label}>Full name</label>
          <input id="bpo-name" className={field} placeholder="Your name" value={form.name} onChange={set("name")} autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="bpo-company" className={label}>Company name</label>
          <input id="bpo-company" className={field} placeholder="Company name" value={form.company} onChange={set("company")} autoComplete="organization" required />
        </div>
      </div>

      <div>
        <label htmlFor="bpo-email" className={label}>Business email</label>
        <input id="bpo-email" type="email" className={field} placeholder="name@company.com" value={form.email} onChange={set("email")} autoComplete="email" required />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="bpo-market" className={label}>Target market</label>
          <select id="bpo-market" className={field} value={form.market} onChange={set("market")}>
            {marketOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="bpo-campaign" className={label}>Campaign type</label>
          <select id="bpo-campaign" className={field} value={form.campaign} onChange={set("campaign")}>
            {campaignOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="bpo-team" className={label}>Expected team size</label>
          <select id="bpo-team" className={field} value={form.teamSize} onChange={set("teamSize")}>
            {teamSizeOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className={label}>Preferred engagement</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {engagementOptions.map((o) => (
            <label key={o} className="flex cursor-pointer items-center gap-2 text-gray-200">
              <input
                type="radio"
                name="engagement"
                value={o}
                checked={form.engagement === o}
                onChange={set("engagement")}
                className="h-4 w-4 accent-[#E6B33C]"
              />
              {o}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="bpo-details" className={label}>Campaign details</label>
        <textarea
          id="bpo-details"
          rows={5}
          className={field}
          placeholder="Tell us about your campaign, volumes, timelines and requirements..."
          value={form.details}
          onChange={set("details")}
        />
      </div>

      {/* Honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website} onChange={set("website")} />

      <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-300">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
          className="mt-1 h-4 w-4 accent-[#E6B33C]"
        />
        <span>
          I agree that Ahaan Software Consulting may contact me about this enquiry, as described in the{" "}
          <a href="/policy/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#E6B33C] underline">
            Privacy Policy
          </a>.
        </span>
      </label>

      <button
        type="submit"
        className="shine-btn relative overflow-hidden bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-8 py-3.5 font-semibold text-black transition hover:-translate-y-0.5"
      >
        Discuss your campaign
      </button>
    </form>
  );
};
