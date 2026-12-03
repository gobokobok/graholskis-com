// Copy for /ai-prototype-sprint, from docs/rebuild/landing-page.md (draft 1, 2026-12-01).
// Wording is kept as written. Open placeholders are empty here and stay hidden until filled.

export const meta = {
  title: "2-Week AI Prototype Sprint for Microsoft 365",
  description:
    "A working AI prototype on your Microsoft 365, in two weeks. Synthetic data, fixed price, and no second payment if it does not work.",
};

/** TODO: fill when known. Empty hides the item. */
export const placeholders = {
  /** Next start date, for example "12 January 2027". */
  nextStart: "",
  /** Founding places left, for example "2 of 3". Show only while it is true. */
  foundingLeft: "",
  /** Client quote, once there is one: { quote, by }. Never name the bank. */
  quote: null as { quote: string; by: string } | null,
};

export const underButton =
  "Pick a time and answer 3 short questions about your team and the process.";

export const bookLabel = "Book a 30-minute call";

export const hero = {
  title: "A working AI prototype on your Microsoft 365, in two weeks",
  sub: "No new licences, no production data. Your risk and IT teams see it working before anything goes live.",
  facts: ["€7,900 fixed", "No working prototype, no second payment"],
};

export const problem = {
  label: "The problem",
  paragraphs: [
    "You have a list of use cases from last year's AI workshop. The Copilot licences are paid for, but nobody can show what they do for your team. Risk has asked for something concrete, and there is nothing to show yet.",
    "People still think AI means ChatGPT, and every automation is called an “agent”. And when someone finally tries to build something, it turns out nobody has access to the tools.",
    "The gap is rarely the technology. It is choosing the right problem, getting the platform ready, and building something small that works on your own stack, so the people who have to say yes can see it.",
  ],
  source:
    "80%+ of AI projects fail by some estimates, and the top root cause is a misunderstood problem",
  sourceLink: { label: "RAND, 2024", href: "https://www.rand.org/pubs/research_reports/RRA2680-1.html" },
  sourceEnd: "That is why the Sprint starts with the process, not the tool.",
};

/** Illustrative example of the method (discussed with a bank, not built): label it as such everywhere. */
export const cost = {
  label: "Where AI goes",
  figure: "20× fewer model calls",
  text: "A bank categorises 1 million transactions a day. Merchant codes, a keyword list and fuzzy matching handle 95%. The LLM sees only the 5% left, and a person checks what it is unsure about. Every decision traces back to a rule or a logged answer.",
  funnel: [
    { share: "60%", step: "Merchant category codes" },
    { share: "25%", step: "Keyword list from past transactions" },
    { share: "10%", step: "Fuzzy matching" },
    { share: "5%", step: "LLM, only on what is left", ai: true },
    { share: "<1%", step: "A person checks what the LLM is unsure about" },
  ],
  note: "Rules first, AI only where rules stop. Before we build, we agree the numbers that matter: accuracy, cost per 1,000 items and how much a person still reviews.",
};

export const audience = {
  label: "Who it is for",
  fit: "Heads of data, analytics and operations teams, and the transformation leads who support them, in banks, insurers and other regulated organisations on Microsoft 365. You have budget and a mandate for AI, but no working example on your own processes yet.",
  notFit:
    "Not a fit if you want a large AI strategy programme, a company-wide training roll-out, or a vendor to run a platform for you long term.",
};

export const steps = {
  label: "How it works",
  items: [
    {
      num: "01",
      when: "Week 1",
      title: "Discovery and readiness",
      text: "We agree the use case and what “working” means in numbers, such as accuracy, cost per item and review effort. I walk through the process with your team and check licences, environments, access and data policies.",
    },
    {
      num: "02",
      when: "Week 2",
      title: "Build in 5 days",
      text: "I build the prototype on your Microsoft 365, in a sandbox with realistic synthetic data. Nothing touches your production systems. Mid-week check-in.",
    },
    {
      num: "03",
      when: "4-hour workshop",
      title: "Demo, next steps",
      text: "Live demo end to end, measured against the numbers we agreed. Then your team changes the prototype themselves: a new data source, an adjusted rule, their own test cases. We finish with cost, governance and the path to a pilot.",
    },
  ],
};

export const deliverables = {
  label: "What you get",
  items: [
    "A working prototype on Microsoft 365, demonstrated live",
    "All source code, configuration and templates, yours to keep",
    "A deployment guide, so your IT team can install it without me",
    "A running-cost estimate based on measured usage",
    "A readiness plan: the access, environments and policies IT must enable before a pilot",
    "A one-page pilot plan: scope, effort, risks and the decisions you need to make",
    "A recording of the demo for colleagues who missed the workshop",
  ],
  needHeading: "What I need from you",
  need: "One named contact, sample documents or data structures (anonymised is fine), and 2 to 3 people from the team for the discovery and the workshop.",
};

export const price = {
  label: "Price",
  amount: "€7,900",
  amountNote: "fixed",
  terms: "50% at kick-off, 50% after the workshop.",
  founding: "The first 3 Sprints are €4,900 in exchange for a case study and a reference call.",
  /** Top of the price card: a marigold chip, then the note as text; ", N left" is added from placeholders.foundingLeft. */
  foundingChip: "Founding price €4,900",
  foundingNote: "First 3 teams, for a case study",
  included: [
    "Two weeks, from discovery to a working demo",
    "Prototype, source code and deployment guide",
    "4-hour hands-on workshop with your team",
  ],
  guaranteeTitle: "No working prototype, no second payment",
  guarantee: [
    "If the prototype does not run the agreed process end to end in the workshop, you do not pay the second half. This applies when the intake items arrive by the agreed date.",
    "If discovery shows the use case cannot work on your platform, you pay only for the discovery.",
  ],
};

export const work = {
  label: "Recent work",
  title: "Knowledge Assistant for a bank's analytics teams",
  paragraphs: [
    "Analytics teams kept repeating work that had been done before. Lessons stayed in people's heads and code stayed in task folders. Generic “chat with your documents” tools did not help, because they answer from whatever is indexed, including unreviewed work.",
    "I built a prototype on the bank's existing Microsoft 365: an assistant in Teams that registers tasks, suggests the closest past case, captures lessons and code when a task closes, and makes them searchable only after the head of department approves them.",
  ],
  stats: [
    { value: "8", label: "workflows tested end to end" },
    { value: "0", label: "new licences to run it" },
    { value: "$1.60", label: "measured cost of a full run" },
  ],
  note: "Every step that changes data is a fixed workflow and ends with a person approving. The AI model is used only where it adds value.",
  videoLink: { label: "Watch the 22-minute walkthrough", href: "https://www.youtube.com/watch?v=mPVLaTeZ5zA" },
  caseLink: { label: "Read the full case", href: "/cases/knowledge-assistant" },
  link: {
    label: "See the public reference version on GitHub",
    href: "https://github.com/gobokobok/knowledge-assistant-m365-reference",
  },
};

export const notReady = {
  label: "Not ready yet?",
  items: [
    {
      title: "10-Point AI Readiness Check",
      meta: "Free, 5 minutes",
      text: "Ten questions on licences, platform access, who can build and data policies. You get a score and the gaps that would stop a first use case.",
      link: { label: "Take the check", href: "/readiness-check" },
    },
    {
      title: "AI Starting Point Briefing",
      meta: "€980, 2 hours",
      text: "A session for your team: what AI can and cannot do for your work, a ranked shortlist of 3 use cases, and a readiness gap list. Credited in full against a Sprint booked within 30 days.",
      link: { label: "Book a call about the Briefing", href: "" }, // empty = the booking page
    },
  ],
};

export const after = {
  label: "After the Sprint",
  items: [
    {
      title: "Pilot",
      text: "The prototype built in your environment on live data, by me or by your developers with me leading. Two phases, each at a fixed price with a decision at the end. You can stop after any phase and keep everything built so far.",
    },
    {
      title: "Builder clinic",
      text: "A monthly session for your internal builders, as Copilot Studio and Power Platform keep changing.",
    },
  ],
};

export const about = {
  label: "About",
  paragraphs: [
    "I am Aleksandrs Graholskis. I have worked in enterprise architecture and IT transformation for more than 15 years. At Siemens Gamesa, I chaired the Architecture Review Board for a 25,000-person organisation and led programmes such as a €2.5M customer platform. After that, I ran my own consultancy for five years.",
    "I design and build the solutions myself, and I keep them as simple as the problem allows. Most requests for an “agent” are better solved by a fixed workflow with one AI step in the right place. It is cheaper, easier to test and easier to explain to a risk function. People approve, the system acts, and you own everything that is built.",
  ],
};

export const faq = {
  label: "Questions",
  items: [
    {
      q: "Do you need access to our systems or real data?",
      a: "Not for the Sprint. It uses a sandbox with synthetic data that matches your structures. Access to your environment and live data is arranged with IT and security only in the pilot.",
    },
    {
      q: "Our people do not have Power Platform access yet. Can we still do a Sprint?",
      a: "Yes. The build happens in my sandbox, and the readiness plan tells your IT team what to enable. For the hands-on part we agree in the intake whether your team works in my sandbox or I make the changes while they decide what to change.",
    },
    {
      q: "We do not use Microsoft 365. Is this for us?",
      a: "Probably not in this form. Ask anyway, and I will tell you honestly if there is a fit.",
    },
    { q: "Who owns the code?", a: "You do. Everything is handed over with documentation." },
    {
      q: "Why a fixed price and not day rates?",
      a: "Because you are buying a result, not my hours, and a fixed price is easier to approve. If the scope changes, we agree the change in writing before any extra work starts.",
    },
    {
      q: "What if the use case turns out not to work?",
      a: "That is a useful result, and it is much cheaper to learn it in two weeks than in a six-month project. See the guarantee above.",
    },
  ],
};

export const final = {
  title: "Find out if a Sprint fits your team",
  text: "A 30-minute call. We look at your team, your platform and where AI could help, and I tell you whether a Sprint, a Briefing or neither is the right next step.",
  vat: "Prices exclude VAT.",
};
