// Home page copy, from docs/rebuild/site-copy.md §1 (draft 1, 2026-12-01). Wording is kept as written.

export const meta = {
  title: "AI prototypes on Microsoft 365 for regulated organisations",
  description:
    "I build working AI prototypes on Microsoft 365 for data, analytics and operations teams in regulated organisations, in two weeks.",
};

export const hero = {
  label: "Aleksandrs Graholskis",
  title: "Your AI budget is approved. Let’s get one use case working on your Microsoft 365.",
  sub: "I build working AI prototypes for teams in regulated organisations, in two weeks.",
  text: "Most teams have an AI budget, Copilot licences and a list of ideas, but nothing running on their own processes. I take one use case and build it on the platform you already have, so your risk and IT teams can see it working before anyone commits to a pilot.",
  credibility: "Former chair of the Architecture Review Board at Siemens Gamesa (25,000 people).",
  button: { label: "See the AI Prototype Sprint", href: "/ai-prototype-sprint" },
  link: { lead: "Not sure where to start?", label: "Take the 5-minute readiness check", href: "/readiness-check" },
};

export const work = {
  label: "Recent work",
  title: "Knowledge Assistant for a bank’s analytics teams",
  text: "An assistant in Teams that captures lessons and code when a task closes and makes them searchable only after the head of department approves them. Built on the bank’s existing Microsoft 365, with no new licences.",
  stats: [
    { value: "8", label: "workflows tested end to end" },
    { value: "0", label: "new licences" },
    { value: "$1.60", label: "per full run" },
  ],
  link: { label: "Read the case", href: "/cases/knowledge-assistant" },
};

export const principles = {
  label: "How I work",
  items: [
    {
      title: "The simplest solution that works",
      text: "Most requests for an “agent” are better solved by a fixed workflow with one AI step in the right place.",
    },
    {
      title: "People approve, the system acts",
      text: "Anything that changes data or reaches a customer passes a person first.",
    },
    {
      title: "You own everything",
      text: "Code, configuration and documentation are handed over. No lock-in.",
    },
  ],
};

export const about = {
  label: "About",
  paragraphs: [
    "I am Aleksandrs Graholskis. I have worked in enterprise architecture and IT transformation for more than 15 years. At Siemens Gamesa, I chaired the Architecture Review Board for a 25,000-person organisation and led programmes such as a €2.5M customer platform. After that, I ran my own consultancy for five years, working with companies in logistics, healthcare and e-commerce.",
  ],
  /** Second paragraph, with an inline link to the Content Factory case. */
  products: {
    before: "Today I build AI solutions myself. I also build my own AI products, such as a ",
    linkLabel: "video production platform",
    linkHref: "/cases/content-factory",
    after: ", and publish open-source tools on GitHub.",
  },
  /** Credibility pages from before the AI work, linked from About only. */
  earlier: { label: "Earlier work", href: "/earlier-work" },
};

export const tools = {
  label: "Free tools",
  items: [
    {
      title: "10-Point AI Readiness Check",
      meta: "Free, 5 minutes",
      text: "Find out what would stop your first AI use case before you start.",
      href: "/readiness-check",
      link: "Take the check",
    },
    {
      title: "AI Problem Board",
      meta: "Free",
      text: "A two-week check your team runs before you approve an AI idea.",
      href: "/ai-problem-board",
      link: "Get the board",
    },
  ],
};

export const final = {
  title: "Have one process you would like to see working with AI?",
  text: "Book a 30-minute call. I will tell you honestly whether a Sprint makes sense for it.",
};
