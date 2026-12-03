// 10-Point AI Readiness Check for Microsoft 365: copy and scoring.
// Structure follows Daniel Priestley's assessment page: hook, three areas, credibility, call to action,
// then contact, 10 scored questions, 5 questions about the visitor, and a results page with a score,
// three insights and a next step that depends on the answers.

export const meta = {
  title: "10-Point AI Readiness Check for Microsoft 365",
  description:
    "Answer 15 questions to find out what would stop your first AI use case on Microsoft 365, and what to do about it. 5 minutes, free.",
};

export const landing = {
  /** Fact pills under the button, as in the Sprint hero */
  facts: ["Free", "Results straight away", "5 minutes · 15 questions"],
  title: "Is your team ready to build its first AI use case on Microsoft 365?",
  sub: "Answer 15 questions to find out what would stop your first use case, and what to do about it.",
  start: "Start the check",
  areasHeading: "What the check looks at",
  credibilityHeading: "Who made this",
  credibility:
    "Built by Aleksandrs Graholskis, former chair of the Architecture Review Board at Siemens Gamesa (25,000 people), who builds AI prototypes on Microsoft 365 for regulated organisations. The questions come from real projects, and from the blockers teams usually find too late.",
  stat: "80%+ of AI projects fail by some estimates. The top root cause is a misunderstood problem, not the technology.",
  statSource: { label: "RAND, 2024", href: "https://www.rand.org/pubs/research_reports/RRA2680-1.html" },
  ctaTitle: "See where your team stands",
  cta: "It takes 5 minutes, it is free, and you get your score with three recommendations straight away.",
};

export type AreaKey = "platform" | "usecase" | "people";

export const areas: { key: AreaKey; num: string; name: string; text: string }[] = [
  {
    key: "platform",
    num: "01",
    name: "Platform and access",
    text: "Licences, environments and who is allowed to build. The blocker most teams find too late.",
  },
  {
    key: "usecase",
    num: "02",
    name: "Use case and data",
    text: "Whether you have one problem with an owner, a number attached and data the tool can reach.",
  },
  {
    key: "people",
    num: "03",
    name: "People and governance",
    text: "Whether risk knows about it, where people approve, and whether your team knows what AI can and cannot do.",
  },
];

export const scored: { id: string; area: AreaKey; text: string }[] = [
  { id: "q1", area: "platform", text: "At least one person on your team has a Copilot Studio or Power Platform licence, or a trial." },
  { id: "q2", area: "platform", text: "You have a Power Platform environment for building and testing, separate from production." },
  { id: "q3", area: "platform", text: "Someone on your team is allowed to create apps, flows or agents." },
  { id: "q4", area: "platform", text: "Your Power Platform data policies are defined, and the team knows what they allow." },
  { id: "q5", area: "usecase", text: "You have one AI use case agreed with a named business owner." },
  { id: "q6", area: "usecase", text: "The process has a number you measure today, such as hours, errors or cycle time." },
  { id: "q7", area: "usecase", text: "The documents or data the use case needs are in Microsoft 365, or can be reached from it." },
  { id: "q8", area: "people", text: "Risk or compliance knows about the use case and has said what they need to see." },
  { id: "q9", area: "people", text: "You have agreed where a person must approve before AI output is used." },
  { id: "q10", area: "people", text: "Your team can explain the difference between a fixed workflow and an AI \"agent\"." },
];

export const answerOptions = ["Yes", "No", "Not sure"];

export const profile: { id: string; text: string; options: string[] }[] = [
  {
    id: "situation",
    text: "Which best describes where you are today?",
    options: ["Exploring what AI could do", "We have a list of ideas", "One use case is chosen", "A prototype exists", "A pilot is running"],
  },
  {
    id: "outcome",
    text: "What would you most like to have in 90 days?",
    options: ["A clear view of what AI can do for us", "Our first use case chosen", "A working prototype to show stakeholders", "A pilot on live data"],
  },
  {
    id: "obstacle",
    text: "What is the biggest obstacle today?",
    options: ["No access to the platform", "Not sure which use case", "No time or skills in the team", "Risk or IT approval", "Budget"],
  },
  {
    id: "help",
    text: "Which kind of help would suit you best?",
    options: ["Free materials, we will do it ourselves", "A session for our team", "Someone to build a prototype with us", "Someone to lead the whole project"],
  },
];

export const openQuestion = { id: "notes", text: "Is there anything else I should know?", placeholder: "Optional" };

export const bands = [
  {
    min: 0,
    name: "Early",
    text: "You are not ready to build yet, and that is normal. The good news: most of the gaps are decisions, not technology.",
  },
  {
    min: 5,
    name: "Getting there",
    text: "You have parts of the foundation. One or two gaps would stop a first use case, and they are worth closing now.",
  },
  {
    min: 8,
    name: "Ready to build",
    text: "The foundation is in place. The fastest way forward is to build one use case and show it working.",
  },
];

export const insights: Record<AreaKey, { gap: string; ok: string }> = {
  platform: {
    gap: "Nobody on your team can build on the platform yet. This is the blocker most teams find too late. Ask IT for one build environment and maker access for two people. It is usually a small change once someone asks.",
    ok: "Your platform is ready. Many teams lose months here, and you will not.",
  },
  usecase: {
    gap: "You do not yet have one problem with an owner and a number. Start there. Without it, a prototype has nothing to prove.",
    ok: "You have a use case worth building. Keep it narrow: one process, one team.",
  },
  people: {
    gap: "Risk has not seen anything yet. Involve them before the build, not after. Ask what they would need to see to approve a pilot.",
    ok: "Your governance is ahead of most organisations. Use it as an argument for moving faster.",
  },
};

export const nextSteps = {
  sprint: {
    label: "Your next step",
    title: "A working prototype in two weeks",
    text: "You are a good fit for the 2-Week AI Prototype Sprint: one use case built on your Microsoft 365, in a sandbox with synthetic data, then shown and tested by your team in a 4-hour workshop.",
    button: "Book a 30-minute call",
    link: { label: "See the Sprint", href: "/ai-prototype-sprint" },
  },
  briefing: {
    label: "Your next step",
    title: "Choose your first use case",
    text: "The AI Starting Point Briefing gives your team a ranked shortlist of 3 use cases and a readiness gap list in two hours. €980, credited in full against a Sprint.",
    button: "Book a 30-minute call",
  },
  board: {
    label: "Your next step",
    title: "Check one idea before anyone approves a budget",
    text: "Start with the free AI Problem Board. Your team checks one AI idea in two weeks and ends with a ranked list: fix without AI, pilot with AI, or drop.",
    button: "Get the free board",
    href: "/ai-problem-board#free",
  },
  underButton: "Pick a time and answer 3 short questions about your team and the process.",
};
