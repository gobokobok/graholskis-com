// Data for the Knowledge Assistant artefacts (architecture, flows, cost).
// Sources: the build notes in the private demo project (credit readings 2026-11-25 to 11-27, licensing notes),
// the public reference repo (README, capabilities) and the demo screenshots. Synthetic data only; the bank is never named.

export const architecture = {
  label: "How it fits together",
  title: "One agent in Teams, fixed workflows behind it",
  intro:
    "People work in Teams. The agent understands the question and picks a tool. Every step that changes data is a fixed workflow, and nothing becomes searchable until a person approves it.",
  people: { title: "Teams", body: "Task owners ask, start and close tasks. The head of department approves." },
  agent: { title: "Copilot Studio agent", body: "Understands the question and picks the right tool or knowledge source." },
  targets: [
    { n: 1, title: "SharePoint knowledge", body: "Approved case cards, code cards and playbooks. Answers cite the source." },
    { n: 2, title: "Power Automate workflows", body: "Fixed steps that create folders, register tasks and draft cards." },
    { n: 4, title: "GitHub, read-only", body: "Live changes, with change IDs and links. One repository, read tools only." },
  ],
  approval: { n: 3, title: "Approval in Teams", body: "One approval for the card and its code cards. Approve publishes, reject sends it back." },
  shots: [
    { n: 1, src: "/cases/knowledge-assistant/ask.webp", w: 1100, h: 750, caption: "An answer from approved cards only, with citations" },
    { n: 2, src: "/cases/knowledge-assistant/start-task.webp", w: 1100, h: 403, caption: "The agent calls the Start task workflow: folder, playbook, closest past case" },
    { n: 3, src: "/cases/knowledge-assistant/approval.webp", w: 1100, h: 691, caption: "The head of department approves the case card and its code cards in Teams" },
    { n: 4, src: "/cases/knowledge-assistant/live-data.webp", w: 1100, h: 535, caption: "A live answer from GitHub, with the change ID and dates" },
  ],
  note: "Screenshots from the recorded demo in a Microsoft 365 trial tenant. All data is synthetic.",
};

export type FlowKind = "process" | "ai";
export const flows = {
  label: "The eight process flows",
  title: "Eight flows, all automated. Five need no AI.",
  intro:
    "Most of the value comes from process: a standard folder per task type, the same questions at every close, rules that move work from step to step. AI is used where language is the job: answering questions.",
  groups: [
    {
      when: "While working",
      items: [
        { name: "Start a task", kind: "process" as FlowKind },
        { name: "Check task status", kind: "process" as FlowKind },
      ],
    },
    {
      when: "When finishing",
      items: [
        { name: "Close a task", kind: "process" as FlowKind },
        { name: "Turn code into cards", kind: "process" as FlowKind },
        { name: "Approve or send back", kind: "process" as FlowKind },
      ],
    },
    {
      when: "Any time",
      items: [
        { name: "Ask a question", kind: "ai" as FlowKind },
        { name: "Ask for code", kind: "ai" as FlowKind },
        { name: "Ask what changed", kind: "ai" as FlowKind },
      ],
    },
  ],
  legend: { process: "run on process and automation alone", ai: "need AI to answer questions" },
};

export const cost = {
  label: "What it costs to run",
  title: "A full run of all eight flows: $1.60, measured",
  intro:
    "Usage is billed in Copilot credits, about $0.01 each. For people with a Microsoft 365 Copilot licence, using the agent costs nothing extra.",
  max: 5,
  rows: [
    { label: "One answer from the knowledge library", value: 0.12, kind: "estimate" },
    { label: "Start a task", value: 0.3, kind: "estimate" },
    { label: "Close a task, without file processing", value: 1.0, kind: "estimate" },
    { label: "Full run of all eight flows", value: 1.6, kind: "measured", highlight: true },
    { label: "Demo recording with retakes, reasoning model for code cards", value: 5.0, kind: "measured" },
  ],
  footnote:
    "Measured from the tenant's credit readings, November 2026. Estimates use Microsoft's published Copilot credit rates. A standard model instead of a reasoning model for the code-card step is about 7 times cheaper.",
};
