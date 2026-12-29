import type { ServiceSlug } from "./services";
type Entry = {
  slug: string;
  title: string;
  description: string;
  category: string;
  service: ServiceSlug;
};
export const projects = [
  {
    slug: "primetalk-ai",
    title: "Primetalk AI",
    category: "Voice AI · Healthcare",
    service: "ai-voice-agents",
    description:
      "Bringing calls, messages and incoming documents into one front-office workflow for healthcare teams.",
    stack: ["Angular", "Node.js", "WebRTC", "Redis", "AWS"],
    flow: ["Incoming call", "Tenant routing", "Staff handoff"],
  },
  {
    slug: "primevoice",
    title: "PrimeVoice",
    category: "Cloud telephony",
    service: "cloud-telephony",
    description:
      "Managing phone numbers, routing and carrier verification across Twilio and Telnyx.",
    stack: ["React", "PostgreSQL", "BullMQ", "SIP"],
    flow: ["Port request", "Carrier review", "Status update"],
  },
  {
    slug: "scribe4me",
    title: "Scribe4me & VoiceEHR",
    category: "Clinical transcription",
    service: "full-stack-development",
    description:
      "Turning a live conversation into a structured draft note attached to the right appointment.",
    stack: ["React", "WebSockets", "FFmpeg", "Deepgram"],
    flow: ["Audio chunks", "Transcript", "Draft note"],
  },
  {
    slug: "personal-rag",
    title: "Personal RAG",
    category: "Document intelligence",
    service: "ai-rag-development",
    description:
      "A workspace where readers can trace an AI answer back to the passage it came from.",
    stack: ["Angular", "LangGraph", "pgvector"],
    flow: ["Question", "Hybrid search", "Cited answer"],
    source: "https://github.com/AshokSoftDev/rag_ai",
  },
  {
    slug: "ecommerce",
    title: "E-commerce Platform",
    category: "Commerce · Product development",
    service: "saas-development",
    description:
      "Separating storefront publishing, inventory and merchant access in a reusable commerce template.",
    stack: ["Next.js", "Fastify", "PostgreSQL"],
    flow: ["Operator role", "Catalog change", "Storefront"],
    source: "https://github.com/AshokSoftDev/ecommerce-master-template",
  },
] satisfies (Entry & { stack: string[]; flow: string[]; source?: string })[];
export type Project = (typeof projects)[number];
export const articles = [
  {
    slug: "voice-agent-handoffs",
    category: "Voice AI",
    title: "When should an AI receptionist transfer a call?",
    description:
      "A practical way to define transfer rules, preserve context and handle an unanswered queue.",
    service: "ai-voice-agents",
    date: "2026-12-29",
  },
  {
    slug: "checking-rag-citations",
    category: "AI search",
    title: "How to check a citation in a RAG system",
    description:
      "Follow a single claim from the answer to the sentence that should support it.",
    service: "ai-rag-development",
    date: "2026-12-29",
  },
  {
    slug: "campaign-to-enquiry",
    category: "Digital marketing",
    title: "Which landing page brought the right leads?",
    description:
      "A simple method to connect a campaign to the enquiries that fit your business.",
    service: "digital-marketing",
    date: "2026-12-29",
  },
] satisfies (Entry & { date: string })[];
