// Case studies. Every page follows the same six parts:
// header (title, summary, meta) → request → challenges → solution (+ tech stack) → outcome → lessons.

export interface CaseLink {
  href: string; // empty = not published yet, shown as "Coming soon"
  note: string;
}

export interface Case {
  slug: string;
  /** Small label above the title, for example "Case · Banking · Microsoft 365". */
  eyebrow?: string;
  /** Back link at the top of the page. Default: Home. */
  back?: { href: string; label: string };
  /** Section titles, when a case uses its own words. */
  headings?: { request?: string; challenges?: string; solution?: string; outcome?: string; lessons?: string };
  /** Named decisions, shown as cards after the solution. */
  decisions?: { heading: string; items: { title: string; body: string }[] };
  /** Hide the "Next case" link (cases that should end on the booking button). */
  hideNext?: boolean;
  /** Short name for the landing-page card. */
  cardTitle: string;
  /** Page title (H1). */
  title: string;
  /** One-line summary under the title, also used on the card. */
  summary: string;
  /** Overrides the summary on the landing-page card. */
  cardSummary?: string;
  meta: { k: string; v: string }[];
  /** Keywords shown as chips on the card. */
  chips: string[];
  request: string[];
  /** Plain sentences, or a short title with a body. */
  challenges: (string | { title: string; body: string })[];
  solution: {
    intro: string[];
    /** Named parts of the solution, rendered as cards. */
    parts?: { title: string; body: string }[];
    /** Show the case diagram after the intro (Content Factory). */
    showVisual?: boolean;
    /** Paragraphs after the parts. */
    outro?: string[];
    /** A titled list after the paragraphs. */
    points?: { title: string; items: string[] };
    stack: string;
  };
  outcome: string[];
  /** Render the outcome as a list of cards instead of paragraphs. */
  outcomeAsList?: boolean;
  /** Optional headline figures shown above the outcome text. */
  figures?: { metric: string; label: string }[];
  lessons: string[];
  links?: {
    product?: CaseLink; // live product, usually a subdomain of graholskis.com
    code?: CaseLink; // GitHub repository with the code
    project?: CaseLink; // GitHub repository with the project description only
    video?: CaseLink; // YouTube walkthrough
  };
  /** Product screenshots layered in the page header: one desktop, one or two phones. */
  showcase?: { desktop: string; mobile: string[]; alt: string };
  /** Shown first on the landing page, as a dark card. */
  featured?: boolean;
  /** True while the text is a draft waiting for the real content. */
  placeholder: boolean;
  /** Diagram on the landing-page card (and inside the solution for Content Factory). */
  visual:
    | { kind: "bars"; name: string; values: number[]; labels: string[] }
    | { kind: "flow"; steps: { label: string; sub?: string; c?: number; gate?: boolean }[]; loop?: string };
}

export const cases: Case[] = [
  {
    slug: "knowledge-assistant",
    eyebrow: "Case · Banking · Microsoft 365",
    back: { href: "/#work", label: "All work" },
    cardTitle: "Knowledge Assistant for a bank\u2019s analytics teams",
    title: "A knowledge assistant that only answers from approved work",
    summary:
      "An assistant in Teams that captures lessons and code when a task closes and makes them searchable only after the head of department approves them.",
    meta: [
      { k: "Client", v: "A bank\u2019s analytics teams (not named)" },
      { k: "Role", v: "Solution designer and sole builder" },
      { k: "Platform", v: "Microsoft 365, Copilot Studio, Power Automate, SharePoint, Teams" },
      { k: "Period", v: "November 2026" },
    ],
    chips: ["Microsoft 365", "Copilot Studio", "Power Automate"],
    headings: {
      request: "The problem",
      solution: "What I built",
      outcome: "Results",
      lessons: "What this means for your team",
    },
    request: [
      "Analytics teams in a bank repeated work that had been done before: model updates, management reports, categorisation changes. Lessons stayed in people\u2019s heads and code stayed in task folders. When the next similar task started, nobody found either.",
      "Generic \u201cchat with your documents\u201d tools did not solve this. They answer from whatever is indexed, including unfinished and unreviewed work, and they do not capture anything new. The bank needed to see, in a workshop, that knowledge can be captured at the end of a task, reviewed by a person and reused at the start of the next one, on its existing Microsoft 365 and without new licences.",
    ],
    challenges: [],
    solution: {
      intro: ["An assistant in Teams, backed by SharePoint and Power Automate, that supports the full life of a task:"],
      parts: [
        { title: "Ask", body: "Answers only from approved case cards, code cards and playbooks, with the source cited. Says so when nothing relevant exists." },
        { title: "Start a task", body: "Registers it, creates its folder from a template, returns the playbook and the closest past case." },
        { title: "Close a task", body: "Asks the retrospective questions and drafts a case card. The owner confirms, and nothing is invented." },
        {
          title: "Code cards",
          body: "SQL and notebooks become searchable snippets. An AI step describes each one and removes secrets and customer IDs. The code itself stays unchanged.",
        },
        { title: "Approve", body: "The head of department approves everything in one Teams approval. Nothing is searchable before that." },
        { title: "Live changes", body: "Answers about recent changes from source control, with change IDs and links." },
      ],
      stack: "Microsoft 365, Copilot Studio, Power Automate, SharePoint, Teams.",
    },
    decisions: {
      heading: "Key decisions",
      items: [
        {
          title: "The AI decides, the workflows act",
          body: "The assistant understands the question and picks a tool. Every step that changes data is a fixed workflow that ends with a person confirming or approving.",
        },
        {
          title: "Knowledge only after approval",
          body: "Drafts are excluded from search. I also switched off access to users\u2019 mail and chats, so answers cannot come from unreviewed sources.",
        },
        { title: "Identity from the platform, not the chat", body: "Access checks cannot be manipulated from a prompt." },
        {
          title: "Portable by design",
          body: "One solution, settings as variables, SharePoint built by script, so the bank can install it in its own environment.",
        },
      ],
    },
    figures: [
      { metric: "8", label: "workflows tested end to end with three user roles" },
      { metric: "0", label: "new licences to run it" },
      { metric: "$1.60", label: "measured cost of one full run" },
    ],
    outcome: [
      "11 of the 19 capabilities in the target design built, 7 partly, with a clear path to a pilot.",
      "A deployment guide and scripts, so the bank can install it without me or any AI coding tool.",
      "A cleaned reference version published on GitHub.",
    ],
    outcomeAsList: true,
    lessons: [
      "The same approach works for most knowledge-heavy teams on Microsoft 365: one process, a fixed workflow with AI only where it adds value, human approval, and measured cost. That is what the Sprint delivers in two weeks.",
    ],
    links: {
      code: {
        href: "https://github.com/gobokobok/knowledge-assistant-m365-reference",
        note: "The cleaned public reference version.",
      },
      video: {
        href: "https://www.youtube.com/watch?v=mPVLaTeZ5zA",
        note: "A 22-minute walkthrough of the build.",
      },
    },
    hideNext: true,
    placeholder: false,
    visual: { kind: "flow", steps: [{ label: "Ask" }, { label: "Start" }, { label: "Close" }, { label: "Approve" }] },
  },
  {
    slug: "content-factory",
    back: { href: "/", label: "Home" },
    cardTitle: "GenAI for online content creators",
    title: "GenAI for online content creators",
    summary: "A pipeline that turns a creator’s idea into a finished video, with human-in-the-loop approvals.",
    meta: [
      { k: "Product", v: "Content Factory" },
      { k: "Role", v: "Product owner and builder" },
      { k: "Period", v: "2026" },
      { k: "Built with", v: "Claude Code" },
    ],
    chips: ["LangGraph", "FastAPI", "Claude"],
    request: [
      "I wanted to run a faceless YouTube Shorts channel about American housing economics. Producing one video by hand takes hours: finding an idea, writing a fact-checked script, collecting footage, recording a voice and editing. I wanted this to take minutes of my attention per video, without losing control over quality.",
    ],
    challenges: [
      { title: "Quality at every step", body: "A fully automatic flow produced wrong facts, mismatched footage and misheard words in captions. The pipeline needed human approval points." },
      { title: "Cost", body: "Every video calls several paid APIs for text, voice, images and transcription. Costs had to be visible and capped before anyone else could use the tool." },
      { title: "Reliability", body: "A render with ten steps fails somewhere. Every step had to be repeatable without redoing the previous ones." },
      { title: "A second audience", body: "The tool started as an operator tool. Friends needed a simpler flow, with their own accounts and their own data." },
    ],
    solution: {
      intro: [
        "The platform takes a project through five steps, and each step stores its result so it can be reviewed or repeated.",
      ],
      showVisual: true,
      outro: [
        "Behind it, each step is a small stateless worker. LangGraph runs the workers and a Postgres checkpoint allows a run to resume after a restart. Every output is a versioned artifact, so I can see which prompt and model produced it. The render runs either on the server with FFmpeg or on my laptop through a CapCut export, both from the same timeline.",
      ],
      points: {
        title: "Other parts",
        items: [
          "Operator mode for me, and a simplified “Creator” flow for friends (pick a story, a voice and characters, see the cost, get a video).",
          "Google sign-in, per-user data isolation and server-side access checks.",
          "Credits with a hold before each paid call, a refund if the call fails, and hard limits so nobody can overspend. The owner tops up accounts and sees usage.",
          "Two security audits, with findings tracked and fixed, and a backup and restore drill.",
        ],
      },
      stack:
        "Python, FastAPI, LangGraph, Postgres, Cloudflare R2, FFmpeg, Claude and other model APIs, plain HTML and JavaScript, Railway.",
    },
    outcome: [
      "The full flow works from idea to rendered video in production, in 9:16 and 16:9, with real runs reviewed by hand.",
      "Around 3,400 automated tests pass.",
      "Credits, limits and the owner admin view are built. They are switched off until the friends beta opens.",
      "Not yet done: online payments, publishing to YouTube.",
    ],
    outcomeAsList: true,
    lessons: [
      "Human approval points cost little and catch most errors. I would add them earlier next time.",
      "Store every step’s output as its own artifact. Retrying one step is then cheap and debugging is simple.",
      "Plan billing and access control before a second user arrives, not after. Adding them later touched almost every paid call.",
      "A fixed flow with an LLM at some steps worked better than an autonomous agent. I knew the order of the steps in advance, so I did not need an agent to decide it.",
    ],
    links: {
      product: { href: "https://cf.graholskis.com", note: "cf.graholskis.com, the Content Factory studio" },
      code: { href: "https://github.com/gobokobok/content-factory-saas", note: "Full source, FastAPI and vanilla JS" },
      video: { href: "", note: "How I built it, step by step" },
    },
    showcase: {
      desktop: "/cases/content-factory/desktop-storyboard.webp",
      mobile: ["/cases/content-factory/mobile-storyboard.webp", "/cases/content-factory/mobile-render.webp"],
      alt: "Content Factory storyboard on desktop, and the storyboard and render steps on a phone",
    },
    featured: true,
    placeholder: false,
    visual: {
      kind: "flow",
      steps: [
        { label: "Idea shortlist", c: 1 },
        { label: "Fact-checked script", c: 2 },
        { label: "Storyboard", sub: "scenes, visuals, on-screen text", c: 3 },
        { label: "Assets", sub: "stock footage, AI images, voiceover", c: 4 },
        { label: "Render and metadata", c: 5 },
      ],
      loop: "A human approves each step before the next one starts",
    },
  },
  {
    slug: "industrial-iot",
    back: { href: "/earlier-work", label: "Earlier work" },
    cardTitle: "Equipment tracking with IoT devices",
    title: "Equipment tracking with IoT devices",
    summary:
      "From a 20-line requirements list to an RFID business case with over €500K in identified annual savings.",
    meta: [
      { k: "Role", v: "Product Owner and Enterprise Architect, through SitaEst APs" },
      { k: "Client", v: "Road safety equipment provider, Scandinavia and Germany" },
      { k: "Scope", v: "~30 depots, thousands of assets" },
      { k: "Phase", v: "Discovery to business case, prototype and roadmap" },
    ],
    chips: ["RFID", "Business case", "Figma"],
    request: [
      "The client sent an Excel file with about 20 high-level requirements. Their equipment management system covered orders, planning and depot allocation, but visibility stopped when equipment left the depot. They could not see what was delivered, returned, damaged or missing. They asked me to extend the system to close that gap.",
    ],
    challenges: [
      "The requirements described a solution. They did not describe the problem.",
      "Inventory was counted by hand twice a year and typed into Excel. This produced a discrepancy of around 7% and consumed roughly 400 person-days per year.",
      "After shipment, the client often could not prove what had been delivered versus what came back. They could not bill for missing or damaged equipment and absorbed the loss.",
      "The business case had to hold up with leadership, so hardware cost and feasibility could not rest on vendor assumptions.",
    ],
    solution: {
      intro: [
        "I did not start from the requirements list. A first workshop with IT and the business process manager, about 90 minutes, showed that the real problem was a structural lack of asset visibility. I reworked the 20 requirements into a discovery backlog covering business problems, user needs, edge cases and operational scenarios.",
        "The solution is an RFID-based asset management platform: passive tags on individual units, RFID gates at depot entrances and exits, and handheld readers for warehouse and field staff. The unit economics are simple. A piece of equipment is worth around €20 or more, and a tag costs about €0.10.",
        "I redesigned the processes end to end: dispatch through the gate, delivery confirmation on site, damage and loss reporting during use, and automatic updates on return. Each asset also gets a digital history (activation, deployments, maintenance), which supports replacement planning based on age and utilisation.",
        "Before finalising the business case, I sourced an RFID supplier in China, ordered samples and tested the use case with the technical team. I built clickable Figma prototypes for the warehouse and field mobile app and for the back-office web app, based on defined personas and user journeys.",
        "I presented the business case to business management, IT leadership and operations. It included a phased roadmap: discovery and design (2-3 months), a pilot at one depot (3-6 months), and scale-out across all depots (12-18 months).",
      ],
      stack:
        "Passive RFID tags, RFID gates, handheld readers, integration with the client’s existing equipment management system, Figma for prototypes.",
    },
    figures: [
      { metric: "€500K+", label: "annual savings identified" },
      { metric: "400", label: "person-days of manual counting per year" },
      { metric: "~7%", label: "inventory discrepancy before" },
    ],
    outcome: [
      "The business case identified over €500K in annual savings. The sources are the recovered 400 person-days of manual counting, a lower inventory discrepancy and safety-stock buffer, and revenue recovered from equipment that could not be billed. The hardware assumptions were tested on physical samples before the case went to leadership. My engagement covered discovery through roadmap and prototype.",
    ],
    lessons: [
      "A requirements list often describes a solution someone has already chosen. One structured workshop was enough to show it did not match the problem.",
      "Quantify the problem in person-days, percentages and unit costs. That is what leadership can act on.",
      "Test the hardware before the business case, not after.",
      "Propose a pilot at one site before a full rollout. It reduces risk and makes approval easier.",
    ],
    placeholder: false,
    visual: {
      kind: "flow",
      steps: [
        { label: "Depot gate", c: 1 },
        { label: "On site", c: 2 },
        { label: "In use", c: 3 },
        { label: "Return gate", c: 4 },
      ],
    },
  },
  {
    slug: "enterprise-iam",
    back: { href: "/earlier-work", label: "Earlier work" },
    cardTitle: "Enterprise IAM, aligned onboarding and offboarding",
    title: "Enterprise IAM, aligned onboarding and offboarding",
    summary:
      "A governed identity lifecycle for employees and external users across a 25,000-person organisation.",
    meta: [
      { k: "Role", v: "Enterprise Architect, owner of the IAM capability" },
      { k: "Organisation", v: "Siemens Gamesa Renewable Energy" },
      { k: "Scope", v: "Global, employees and external workforce, multi-year and phased" },
      { k: "Partners", v: "Deloitte, Infosys" },
    ],
    chips: ["Workday", "Azure AD", "ServiceNow"],
    request: [
      "After the 2017 merger, identity management was left open by the IT rationalisation programme. The CIO raised it as a risk: there was no consistent governance, little transparency, and no clear ownership of identities. I was asked to define the target architecture and the roadmap to reach it.",
    ],
    challenges: [
      "Regional SAP HR systems ran in parallel, with no single source of identity.",
      "On-premise Active Directory, Azure AD, Microsoft Identity Manager and ServiceNow were all in use. The result was duplicate identities, inconsistent data and manual provisioning.",
      "External users (consultants, contractors, students, technicians at wind farm sites) had no accountable owner.",
      "The Workday rollout was a phased regional migration over several years. Old and new systems had to run side by side.",
      "The work needed alignment between the CIO, Infrastructure, Cybersecurity and Enterprise Architecture. None of them reported to me.",
    ],
    solution: {
      intro: [
        "I treated this as a product problem before a technical one. I started with the current state and identified four user groups with different needs: employees, external users, IT administrators and HR. Employees and external users needed different lifecycles, not one generic process.",
      ],
      parts: [
        {
          title: "Internal employees",
          body: "Workday is the source of truth and generates the unique identifier. Microsoft Identity Manager synchronises the identity into Azure AD, and access follows organisational rules. This is a standard joiner-mover-leaver lifecycle.",
        },
        {
          title: "External users",
          body: "An internal employee acts as sponsor and requests the identity in ServiceNow. After approval, the identity is created in Azure AD through Microsoft Identity Manager, with the identifier and ownership recorded.",
        },
        {
          title: "Governance",
          body: "Every identity has a named owner and sponsor. If a sponsor leaves the company, responsibility moves automatically to their management chain, so no external account exists without an accountable person. A golden-record matching approach checks whether a person already exists before a new identity is created.",
        },
        {
          title: "Transition",
          body: "Legacy SAP HR systems stayed synchronised with Azure AD during the migration. Their dependencies were decommissioned region by region as each completed the move to Workday.",
        },
      ],
      outro: [
        "I ran architecture reviews and weekly governance meetings on progress, budget, risks and decisions. I prepared the initial budget (consultants, internal resources, licences, technology) and handed it to the project manager for delivery. I was involved in selecting and onboarding Deloitte and governed Infosys’s ServiceNow development through architecture review.",
      ],
      stack:
        "Workday, legacy SAP HR, on-premise Active Directory, Azure AD (Microsoft Entra), Microsoft Identity Manager, ServiceNow.",
    },
    outcome: [
      "The organisation moved from a fragmented, manual landscape to a centralised model across Workday, ServiceNow and Azure AD. The programme tracked these measures: provisioning cycle time, external request turnaround, duplicate identities, ownership coverage (target: 100% of identities with a responsible owner), dormant identity cleanup, and manual provisioning effort.",
    ],
    lessons: [
      "Different identity types need different lifecycles. A single process either blocks employees or leaves external users unmanaged.",
      "Accountability has to be built into the system. A policy alone does not survive people changing roles or leaving.",
      "In a phased migration, the transition design is as important as the target state.",
      "A job title does not limit the scope of the work. Discovery, prioritisation and roadmap sequencing were the same product skills, applied to an internal capability.",
    ],
    placeholder: false,
    visual: {
      kind: "flow",
      steps: [
        { label: "Workday", c: 1 },
        { label: "Identity Manager", c: 2 },
        { label: "Azure AD", c: 3 },
        { label: "Access", c: 4 },
      ],
    },
  },
];
