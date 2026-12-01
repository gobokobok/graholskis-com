// AI Problem Board, copy v2 (20 Nov 2026) with the rebuild edits from docs/rebuild/site-copy.md §4 (2026-12-01):
// one free path, the paid kit and the kit + review call are removed, and the page ends with the Sprint.
// The free board form sends the request by email until the files exist.

export const meta = {
  title: "AI Problem Board",
  description:
    "A two-week check your own team runs before you approve an AI idea. You end with a ranked list: fix now without AI, pilot with AI, or drop.",
};

export const hero = {
  eyebrow: "Free",
  title: "AI Problem Board",
  lead: "Your team brings you AI ideas faster than anyone can check them. Each one arrives with a vendor demo and a budget request. Very few arrive with a measured problem.",
  sub: "The AI Problem Board is a two-week check your own team runs before you approve anything. You end with a short ranked list: what to fix now without AI, what deserves an AI pilot, and what to drop.",
  free: "Download the free board",
  bookLink: "Or book a call to talk about your idea",
};

export const cost = {
  heading: "What unchecked ideas cost you",
  intro: "Most AI projects do not fail on the technology. They fail because nobody checked the problem first.",
  lead: "The research says the same:",
  items: [
    {
      figure: "95%",
      text: "of generative AI pilots in one study had little or no measurable impact on profit and loss. The tool worked. The KPI did not move.",
      source: "MIT NANDA, The GenAI Divide, 2025",
      href: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/",
    },
    {
      figure: "30%+",
      text: "of generative AI projects were expected to be dropped after the proof of concept, with unclear business value among the reasons. Nobody had defined what \u201Cgood\u201D looks like.",
      source: "Gartner, July 2024",
      href: "https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025",
    },
    {
      figure: "70%",
      text: "of the value from AI comes from people and processes, not from algorithms or technology. Skip the people who do the work, and most of the value goes with them.",
      source: "BCG, 10-20-70 rule",
      href: "https://www.bcg.com/featured-insights/the-leaders-guide-to-transforming-with-ai",
    },
    {
      figure: "80%+",
      text: "of AI projects fail by some estimates, twice the rate of IT projects without AI. The top root cause: the problem was misunderstood or miscommunicated.",
      source: "RAND, 2024",
      href: "https://www.rand.org/pubs/research_reports/RRA2680-1.html",
    },
  ],
  closing: "Each of these costs budget, months and your team’s patience with the next idea.",
};

export const what = {
  heading: "What it is",
  lead: "A one-page board that takes one business problem from “AI could help here” to a measured, ranked list of fixes, in two weeks, run by your own people.",
  body: "It is the method I use with clients to choose what to build, packaged so your team can run it without me.",
  resultsLabel: "At the end you have",
  results: [
    { name: "The problem in numbers", text: "How big it is, where it happens and when." },
    { name: "Quick fixes", text: "Changes to a rule or a process that need no AI and can start in week three." },
    { name: "AI use cases, if any survive", text: "Each with a low and high value estimate, a small test and a rule for when to stop." },
    {
      name: "A go or stop decision",
      text: "One that someone else can check, and a one-page request to management: data access, an owner, a review date.",
    },
  ],
  callout: { lead: "Often the answer is a process fix and no AI at all.", rest: "That is a good result." },
};

export const how = {
  heading: "How it works",
  steps: [
    {
      name: "Agree the target",
      when: "one 90-minute session",
      text: "Which number hurts most? What must not get worse while you fix it? Which part of the business is in scope, and who owns it?",
    },
    {
      name: "Describe today and make one guess",
      when: "",
      text: "How is the work done now, and where does it break? The team writes down one guess about the cause, so the fact-finding has a direction.",
    },
    {
      name: "Check the facts",
      when: "two weeks",
      text: "The team measures the problem and tests the guess. They also check whether the data is good enough to build on. Then go or stop.",
    },
    {
      name: "Decide what to do",
      when: "",
      text: "Simple fixes come first. AI is considered only where a rule or process change cannot do the job. Every idea that survives gets an owner, a dated target, a small test and a stop rule.",
    },
  ],
  rule: { lead: "The rule behind every step:", rest: "evidence someone else can check, not an opinion." },
  facilitatorLabel: "For the person who will run it",
  columns: ["Goal and limits", "Scope", "How it works today", "The guess", "The facts", "The options", "The safeguards", "The test plan"],
};

export const example = {
  heading: "A short example",
  intro:
    "A regional food distributor has one warehouse with 120 pickers. Overtime is 12% of hours and rising. The proposal on the table is an AI forecasting tool.",
  note: "All figures are synthetic.",
  rows: [
    { label: "Target", text: "Lower cost per order line. On-time dispatch must stay at 98%." },
    { label: "Today", text: "The roster is built in a spreadsheet. Overtime is called at 2 pm, when the gap shows." },
    { label: "Guess", text: "Overtime comes from a late-afternoon wave of orders, not from total volume." },
    { label: "Facts after two weeks", text: "70% of overtime falls on Mondays and Fridays between 3 and 6 pm. Large customers send their orders late." },
    { label: "Quick fixes", text: "An earlier order cut-off for the top 10 customers, and a flexible pool of staff for peak days." },
    {
      label: "AI use case",
      text: "An hourly forecast of orders, which then feeds the shift plan. Team leads approve every plan, and nobody is scored individually.",
    },
    {
      label: "Test",
      text: "Check the forecast against the last six months. Then run it beside the current plan on one shift for four weeks. Stop if it is no more accurate than today’s plan.",
    },
  ],
  value: {
    label: "The value",
    figure: "50,000 to 100,000 EUR",
    unit: "a year",
    text: "One percentage point of overtime is about 2,040 hours a year, or about 25,000 EUR in overtime premium. Cutting 2 to 4 points is worth roughly 50,000 to 100,000 EUR a year.",
  },
  after: "The quick fixes go first. The AI use case then has to beat the improved process, not the old one.",
  other:
    "The same board works for a month-end close that takes too long, a support backlog or slow hiring. It fits any process with a number attached.",
};

export const asks = {
  heading: "What it asks of you",
  items: [
    {
      name: "Time",
      text: "One 90-minute session. Then two weeks in which the person running the board spends about one day a week, the process owner an hour a week, and the people who do the work an hour or two each.",
    },
    {
      name: "People",
      text: "A process owner, someone from your team to run the board, and the people who do the work. No data science skills are needed at this stage.",
    },
    { name: "Data", text: "Access to the numbers you already have on the process. No new systems." },
  ],
  risk: {
    lead: "What you risk. Very little.",
    rest: "The worst outcome is two weeks spent and a documented “stop”. That is still cheaper than a pilot that goes nowhere.",
  },
};

export const getBoard = {
  label: "Get the board",
  name: "Free",
  note: "email required",
  gets: "The blank board, a one-page overview and the technique selector.",
  button: "Download the free board",
  formButton: "Send me the free board",
};

export const survives = {
  label: "When an idea survives",
  title: "Your top idea, working in two weeks",
  text: "If the board ends with an AI use case worth testing, the next step is to see it working. In the 2-Week AI Prototype Sprint, I build it on your Microsoft 365, in a sandbox with synthetic data, and your team tests it in a 4-hour workshop. €7,900 fixed, and you do not pay the second half if it does not work end to end.",
  link: { label: "See the Sprint", href: "/ai-prototype-sprint" },
};

/** Not shown on the site: the email that delivers the free board (site-copy §4). */
export const deliveryEmail = {
  subject: "Your AI Problem Board",
  body: "Here is the board, the one-page overview and the technique selector. Start with column 1: which number hurts most, and what must not get worse while you fix it. If an AI use case survives the two weeks and you want to see it working, reply to this email or book a call: [Calendly link]. Aleksandrs",
};

export const faq = {
  heading: "Questions",
  items: [
    { q: "Is this only for operations?", a: "No. It works for any process with a number attached: cost, time, errors, backlog." },
    {
      q: "Do we need data scientists?",
      a: "Not to run the board. You will need them later, and only for the use cases that pass the check.",
    },
    {
      q: "What if the answer is “no AI”?",
      a: "Then you have saved the cost of a pilot, and you usually have a process fix to make. Many boards end this way.",
    },
    {
      q: "Does our data leave the company?",
      a: "No. The board is templates and documents, so your numbers stay in your own tools.",
    },
  ],
};
