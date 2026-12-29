type Service = {
  slug: string;
  title: string;
  summary: string;
  buyerQuestion: string;
};

export const services = [
  {
    slug: "ai-voice-agents",
    title: "AI Voice Agents & Automation",
    summary:
      "Answer routine calls, capture the reason for calling and pass complex requests to staff.",
    buyerQuestion: "Can an AI receptionist transfer a caller to a person?",
  },
  {
    slug: "ai-rag-development",
    title: "Custom AI & RAG Solutions",
    summary:
      "Help teams search internal documents and check answers against the original passages.",
    buyerQuestion: "How can my team verify an AI answer?",
  },
  {
    slug: "full-stack-development",
    title: "Full-Stack Web Development",
    summary:
      "Connect customer portals and internal dashboards to the APIs and databases your team uses.",
    buyerQuestion: "Can you build a new interface on top of our existing API?",
  },
  {
    slug: "saas-development",
    title: "SaaS Product Development",
    summary:
      "Build a subscription product with account onboarding, team permissions and separate customer data.",
    buyerQuestion: "How will you keep each customer’s data separate?",
  },
  {
    slug: "cloud-telephony",
    title: "Cloud Telephony & WebRTC",
    summary:
      "Add browser calling, phone number management and call routing with providers such as Twilio and Telnyx.",
    buyerQuestion: "Can our team make calls directly from the browser?",
  },
  {
    slug: "cloud-infrastructure",
    title: "AWS & Cloud Infrastructure",
    summary:
      "Plan AWS environments, automate releases and give your team visibility into production issues.",
    buyerQuestion:
      "How can we release changes and recover if a deployment fails?",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    summary:
      "Connect search strategy, campaign landing pages and conversion measurement to qualified enquiries.",
    buyerQuestion: "How can we tell which campaigns bring in qualified leads?",
  },
] as const satisfies readonly Service[];

export type ServiceSlug = (typeof services)[number]["slug"];
