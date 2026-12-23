
import { useState } from "react";
import { toast } from "react-toastify";

import {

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
  website: "",
};

type FormState = typeof initial;

// Light Theme Input Styling
const field =
  "w-full rounded-lg border border-[#DCCBA5] bg-[#FFFEFA] px-4 py-3 text-[#302819] placeholder:text-[#A69B85] outline-none transition-all duration-300 focus:border-[#C48A18] focus:bg-white focus:ring-2 focus:ring-[#E6B33C]/20";

const label =
  "mb-2 block text-sm font-medium text-[#514735]";


export const BpoEnquiryForm = () => {
  const [form, setForm] = useState<FormState>(initial);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const set =
    (key: keyof FormState) =>
      (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
      ) =>
        setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    // Honeypot spam protection
    if (form.website) return;

    // Required field validation
    if (
      !form.name.trim() ||
      !form.company.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      toast.error(
        "Please enter your name, company and a valid business email."
      );
      return;
    }

    // Privacy consent validation
    if (!form.consent) {
      toast.error("Please accept the privacy consent to continue.");
      return;
    }

    setIsSubmitting(true);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(
        `https://formsubmit.co/vishal@ahaansoftware.com`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          signal: controller.signal,
          body: JSON.stringify({
            name: form.name.trim(),
            company: form.company.trim(),
            email: form.email.trim(),
            market: form.market,
            campaign: form.campaign,
            teamSize: form.teamSize,
            engagement: form.engagement,
            details: form.details,
            consent: "Accepted",
            _subject: `BPO Enquiry - ${form.company.trim()}`,
            _replyto: form.email.trim(),
            _template: "table",
            _honey: form.website,
          }),
        }
      );

      const result = await response.json();

      console.log("FormSubmit HTTP status:", response.status);
      console.log("FormSubmit response:", result);

      if (
        !response.ok ||
        (result.success !== true && result.success !== "true")
      ) {
        throw new Error(
          result.message || `Submission failed (HTTP ${response.status}).`
        );
      }

      toast.success("Your enquiry has been submitted successfully!");
      setForm(initial);

    } catch (error) {
      console.error("BPO form submission error:", error);

      if (error instanceof Error && error.name === "AbortError") {
        toast.error("Request timed out. Please try again.");
      } else {
        toast.error(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."
        );
      }

    } finally {
      clearTimeout(timeout);
      setIsSubmitting(false);
    }
  };

  return (
    <form
  action="https://formsubmit.co/vishal@ahaansoftware.com"
  method="POST"
  className="space-y-6"
      noValidate
    >
      <input
  type="hidden"
  name="_subject"
  value="New BPO Enquiry - Ahaan Software Consulting"
/>

<input
  type="hidden"
  name="_template"
  value="table"
/>
     
      {/* Name & Company */}
      <div className="grid gap-5 sm:grid-cols-2">

        <div>
          <label htmlFor="bpo-name" className={label}>
            Full name <span className="text-[#B88728]">*</span>
          </label>

          <input
            id="bpo-name"
            name="name"
            type="text"
            className={field}
            placeholder="Your name"
            value={form.name}
            onChange={set("name")}
            autoComplete="name"
            required
          />
        </div>

        <div>
          <label htmlFor="bpo-company" className={label}>
            Company name <span className="text-[#B88728]">*</span>
          </label>

          <input
            id="bpo-company"
            name="company"
            type="text"
            className={field}
            placeholder="Company name"
            value={form.company}
            onChange={set("company")}
            autoComplete="organization"
            required
          />
        </div>

      </div>

      {/* Business Email */}
      <div>
        <label htmlFor="bpo-email" className={label}>
          Business email <span className="text-[#B88728]">*</span>
        </label>

        <input
          id="bpo-email"
          name="email"
          type="email"
          className={field}
          placeholder="name@company.com"
          value={form.email}
          onChange={set("email")}
          autoComplete="email"
          required
        />
      </div>

      {/* Market, Campaign & Team Size */}
      <div className="grid gap-5 sm:grid-cols-3">

        <div>
          <label htmlFor="bpo-market" className={label}>
            Target market
          </label>

          <select
            id="bpo-market"
            name="market"
            className={`${field} cursor-pointer`}
            value={form.market}
            onChange={set("market")}
          >
            {marketOptions.map((o) => (
              <option key={o} value={o} className="bg-white text-[#302819]">
                {o}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="bpo-campaign" className={label}>
            Campaign type
          </label>

          <select
            id="bpo-campaign"
            name="campaign"
            className={`${field} cursor-pointer`}
            value={form.campaign}
            onChange={set("campaign")}
          >
            {campaignOptions.map((o) => (
              <option key={o} value={o} className="bg-white text-[#302819]">
                {o}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="bpo-team" className={label}>
            Expected team size
          </label>

          <select
            id="bpo-team"
            name="teamSize"
            className={`${field} cursor-pointer`}
            value={form.teamSize}
            onChange={set("teamSize")}
          >
            {teamSizeOptions.map((o) => (
              <option key={o} value={o} className="bg-white text-[#302819]">
                {o}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Preferred Engagement */}
      <fieldset>
        <legend className={label}>
          Preferred engagement
        </legend>

        <div className="flex flex-wrap gap-x-6 gap-y-3">

          {engagementOptions.map((o) => (
            <label
              key={o}
              className="flex cursor-pointer items-center gap-2 text-sm text-[#514735] transition-colors hover:text-[#A77B28]"
            >
              <input
                type="radio"
                name="engagement"
                value={o}
                checked={form.engagement === o}
                onChange={set("engagement")}
                className="h-4 w-4 cursor-pointer accent-[#C48A18]"
              />

              {o}
            </label>
          ))}

        </div>
      </fieldset>

      {/* Campaign Details */}
      <div>
        <label htmlFor="bpo-details" className={label}>
          Campaign details
        </label>

        <textarea
          id="bpo-details"
          name="details"
          rows={5}
          className={`${field} resize-y`}
          placeholder="Tell us about your campaign, volumes, timelines and requirements..."
          value={form.details}
          onChange={set("details")}
        />
      </div>

      {/* Honeypot Spam Protection */}
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        value={form.website}
        onChange={set("website")}
      />

      {/* Privacy Consent */}
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#6B6252]">

        <input
          type="checkbox"
          name="consent"
          value="Accepted"
          checked={form.consent}
          required
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              consent: e.target.checked,
            }))
          }
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#C48A18]"
        />

        <span>
          I agree that Ahaan Software Consulting may contact me about this
          enquiry, as described in the{" "}

          <a
            href="/policy/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#A77B28] underline decoration-[#D6B66D] underline-offset-4 transition-colors hover:text-[#79500D]"
          >
            Privacy Policy
          </a>.
        </span>

      </label>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="shine-btn relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-8 py-3.5 font-semibold uppercase tracking-wide text-[#211807] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(196,138,24,0.25)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {isSubmitting ? "Submitting..." : "Discuss Your Campaign"}
      </button>

    </form>
  );
};
