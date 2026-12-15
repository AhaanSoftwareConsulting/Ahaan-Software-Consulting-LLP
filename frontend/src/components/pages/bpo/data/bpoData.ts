import type { Icon } from "@phosphor-icons/react";
import {

  UsersThreeIcon,
  
  TargetIcon,
  CoinsIcon,
  ChartLineUpIcon,
  HandshakeIcon,
  DesktopIcon,
} from "@phosphor-icons/react";

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */
export const BPO_BASE = "/bpo-contact-center-services";
export const BPO_EMAIL = "support@ahaansoftware.com";
export const BPO_WEBSITE = "www.ahaansoftware.com";
export const CALENDLY_URL =
  "https://calendly.com/leads-ahaansoftware/free-consultation";
export const PHONE_US = { label: "+1-646-575-9575", href: "tel:+16465759575" };
export const PHONE_IN = { label: "+91-983-037-1143", href: "tel:+919830371143" };
export const LOGO_DARK = "https://ahaanmedia.com/ahaanwebsite/layouts/asc.webp";

export const BPO_META = {
  title: "UK BPO & Contact Centre Outsourcing Services | Ahaan",
  description:
    "Explore flexible UK BPO outsourcing, voice sales, energy campaigns, surveys, customer support and offshore contact centre solutions from India.",
};

/**
 * TPL, DLG, DBI, Maxi Media and Aura Media are the founder's PREVIOUS
 * PROFESSIONAL EXPERIENCE - not Ahaan's clients or partners. Set this to
 * false to hide the names until the founder confirms the wording.
 */
export const SHOW_EXPERIENCE_ORGS = true;
export const experienceOrgs = ["TPL", "DLG", "DBI", "Maxi Media", "Aura Media"];

/* ------------------------------------------------------------------ */
/* Services (each has its own details page: /services/:slug)           */
/* ------------------------------------------------------------------ */
export interface BpoService {
  slug: string;
  title: string;
  short: string;
  image: string;
  overview: string;
  bullets: string[];
  note?: string;
}

export const bpoServices: BpoService[] = [
  {
    slug: "uk-voice-sales-telemarketing",
    title: "UK Voice Sales & Telemarketing",
    image:
      "https://images.unsplash.com/photo-1560264280-88b68371db39?w=900&q=85",
    short:
      "Outbound sales, customer acquisition and appointment setting for UK campaigns.",
    overview:
      "We build dedicated project teams in India to run outbound voice campaigns for UK businesses, campaign owners and contact centres, working to your approved scripts, processes and quality standards.",
    bullets: [
      "Outbound sales campaigns",
      "Customer acquisition",
      "Lead qualification",
      "Appointment setting",
      "Telesales and customer engagement",
      "Campaign-specific sales support",
    ],
    note: "All outbound activity is undertaken under client instructions, using client-approved scripts and subject to applicable consent and data-protection requirements.",
  },

  

  {
    slug: "energy-campaign-support",
    title: "Energy Campaign Support",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900&q=85",
    short:
      "Customer acquisition, lead generation and enquiry handling for energy campaigns.",
    overview:
      "We support energy-sector campaign owners with outbound engagement and enquiry handling, delivered by a dedicated team trained on your approved sales process.",
    bullets: [
      "Energy-related customer acquisition",
      "Outbound customer engagement",
      "Lead generation and qualification",
      "Appointment setting",
      "Customer enquiry handling",
    ],
    note: "All activities are undertaken subject to client authorisation, applicable consent requirements and relevant industry regulations.",
  },

  {
    slug: "surveys-market-research",
    title: "Surveys & Market Research",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=85",
    short:
      "UK consumer surveys, telephone research and feedback collection.",
    overview:
      "Our founder's background includes UK survey campaigns. We provide telephone-based research teams for consumer surveys, feedback collection and interviews, with data verification built in.",
    bullets: [
      "UK consumer surveys",
      "Telephone research campaigns",
      "Customer feedback collection",
      "Market research interviews",
      "Data verification and record validation",
    ],
  },

  {
    slug: "dedicated-customer-support",
    title: "Dedicated Customer Support",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=85",
    short:
      "Inbound support, enquiry management and retention assistance.",
    overview:
      "A dedicated support team that handles your customer communication by telephone and email, working to your procedures and reporting back on agreed measures.",
    bullets: [
      "Inbound customer support",
      "Customer enquiry management",
      "Email and telephone support",
      "Customer retention assistance",
      "Ongoing customer communication",
    ],
  },

  {
    slug: "usa-outbound-sales",
    title: "USA Outbound Sales",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=85",
    short:
      "B2B outbound calling, lead generation and appointment setting.",
    overview:
      "Outbound business-to-business calling teams for US prospects, focused on generating and qualifying leads and booking appointments for your sales team.",
    bullets: [
      "B2B outbound calling",
      "Lead generation",
      "Appointment setting",
      "Prospect qualification",
      "Sales development support",
    ],
  },

  {
    slug: "back-office-data-processing",
    title: "Back-office & Data Processing",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=85",
    short:
      "Data entry, record verification and administrative support.",
    overview:
      "Reliable back-office support for record handling, verification and documentation, with reporting that fits into your existing workflow.",
    bullets: [
      "Data entry and processing",
      "Record verification",
      "Document processing",
      "Administrative support",
      "Data management and reporting",
    ],
  },
];

export const partnerTypes = [
  "UK campaign owners",
  "Established contact centres needing extra delivery capacity",
  "Marketing and lead-generation agencies",
  "Outsourcing companies looking for an India delivery partner",
];

/* ------------------------------------------------------------------ */
/* Home sections                                                       */
/* ------------------------------------------------------------------ */
export const heroChips = [
  "UK Voice Campaigns",
  "Customer Support",
  "Dedicated Teams",
  "Back-office Support",
];

export const whyPartner: { icon: Icon; title: string; text: string }[] = [
  {
    icon: TargetIcon,
    title: "Experienced Leadership",
    text: "Leadership experience across UK BPO operations, sales campaigns, surveys and business development.",
  },
  {
    icon: UsersThreeIcon,
    title: "Project-Based Team Deployment",
    text: "We build dedicated teams according to your campaign requirements, expected volumes and operational objectives.",
  },
  {
    icon: CoinsIcon,
    title: "Cost-Effective Offshore Delivery",
    text: "Access an India-based delivery model designed to help businesses manage operational costs.",
  },
  {
    icon: ChartLineUpIcon,
    title: "Campaign Supervision",
    text: "Structured team supervision, performance monitoring and quality assurance.",
  },
  {
    icon: HandshakeIcon,
    title: "Flexible Engagement Models",
    text: "Campaign-based, dedicated team and mutually agreed performance-based commercial arrangements.",
  },
  {
    icon: DesktopIcon,
    title: "Technology-Enabled Operations",
    text: "Leverage our technology background for reporting, workflow management and operational efficiency.",
  },
];

export const founder = {
  name: "Vishal Jaiswal",
  role: "Founder & Director",
  tag: "Technology & BPO",
  bio: [
    "With professional exposure to the UK BPO industry, sales campaigns, surveys and business development, Vishal leads Ahaan's expansion into international outsourcing partnerships.",
    "His focus is to build a delivery operation that combines experienced leadership, trained teams, operational discipline and technology-enabled processes.",
  ],
  areas: [
    "UK survey and sales campaigns",
    "International BPO operations",
    "Campaign development and execution",
    "Business partnerships",
    "Team management and operational delivery",
  ],
};

export const deliverySteps = [
  {
    title: "Understand Your Campaign",
    text: "We discuss your process, target audience, expected volumes, campaign objectives and delivery requirements.",
  },
  {
    title: "Define the Engagement",
    text: "We agree on staffing, training, operating procedures, quality standards, reporting and commercial terms.",
  },
  {
    title: "Build Your Team",
    text: "We recruit or allocate suitable resources based on the agreed project requirements.",
  },
  {
    title: "Training & Campaign Preparation",
    text: "Your team receives campaign-specific training, approved scripts and operational guidelines.",
  },
  {
    title: "Campaign Execution",
    text: "We manage the agreed delivery operations with supervision and performance tracking.",
  },
  {
    title: "Review & Optimisation",
    text: "We review agreed KPIs, quality outcomes and operational performance to identify improvements.",
  },
];

export const partnershipModels = [
  {
    title: "Project-Based Outsourcing",
    text: "Teams deployed for specific projects, campaigns or defined periods.",
  },
  {
    title: "Dedicated Team Model",
    text: "A dedicated team operating according to your agreed requirements.",
  },
  {
    title: "Per-Record Model",
    text: "Commercial arrangements based on mutually agreed and verified records.",
  },
  {
    title: "Performance-Based Model",
    text: "Commercial terms linked to agreed performance outcomes, where operationally and legally appropriate.",
  },
  {
    title: "White-Label Delivery Partnership",
    text: "Offshore delivery under your brand, subject to agreed contractual arrangements.",
  },
];

export const markets = [
  {
    name: "United Kingdom",
    text: "Voice sales, energy campaigns, surveys, customer engagement and back-office support.",
  },
  {
    name: "United States",
    text: "B2B outbound sales, lead generation, appointment setting and customer support.",
  },
  {
    name: "Canada",
    text: "Customer engagement, outbound sales and business process support.",
  },
  {
    name: "International Markets",
    text: "Flexible outsourcing and operational support based on client requirements.",
  },
];

/* ------------------------------------------------------------------ */
/* Enquiry form options                                                */
/* ------------------------------------------------------------------ */
export const marketOptions = [
  "United Kingdom",
  "United States",
  "Canada",
  "International",
];
export const campaignOptions = [
  "UK Voice Sales",
  "Energy Campaign Support",
  "Surveys & Market Research",
  "Dedicated Customer Support",
  "USA Outbound Sales",
  "Back-office & Data Processing",
  "Other",
];
export const teamSizeOptions = [
  "1–5 agents",
  "5–10 agents",
  "10–25 agents",
  "25+ agents",
  "Not sure yet",
];
export const engagementOptions = [
  "Project-based",
  "Dedicated team",
  "Per-record",
  "Performance-based",
  "To be discussed",
];
