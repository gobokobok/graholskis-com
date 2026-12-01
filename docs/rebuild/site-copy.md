# graholskis.com: structure and copy for every page

*Draft 1 (2026-12-01). Rebuilt after the Hormozi review: one core offer, free tools that lead to it, one buyer.
Design: Monochrome Console. Items in [square brackets] are placeholders. The Sprint page copy is in
`landing-page.md` in the same folder.*

---

## Site map

```
graholskis.com
├── /                              Home
├── /ai-prototype-sprint           Sprint offer page          → landing-page.md
├── /readiness-check                     10-Point AI Readiness Check     (built: src/pages/readiness-check.astro)
│   └── results                    Dynamic results page       (inside the same page)
├── /ai-problem-board              Free board, ends in the Sprint
├── /cases/knowledge-assistant     The bank case in full
├── /call/thanks                   After booking in Calendly
├── /privacy                       Privacy policy and company details
│
│   Live but not linked from the main paths:
├── /cases/content-factory         Linked only from About
└── /ai-capability-matrix          Reference page, not promoted
```

**Removed:** the €2,000 "AI Implementation" workshop, the "Do it yourself" menu, AI Basics, AI Implementation
online, the Problem Board kit (€149) and kit + review call (€390), ClauseWatch "coming soon", the AIDLC kit on the
home page (it moves to GitHub and the About links).

**Navigation (all pages except the Sprint page and the readiness check):**
Sprint · Work · About · **Book a call**

**Under every booking button:** "Pick a time, answer 3 short questions, and I will tell you honestly whether a
Sprint fits."

**Calendly booking questions:** 1. Company and team. 2. Who would decide on a Sprint? 3. When would you want to
start?

**Rule for every page:** one button, "Book a 30-minute call", to Calendly. The only other action allowed is a free
tool that itself ends in that button.

**How people move:**

```
Posts, talks, outreach ──► Readiness check ──► Results ──► Book a call ──► Sprint
                       └─► Problem Board ────────────┘
Brochure, referrals, warm contacts ──► Sprint page ──► Book a call
Name search, LinkedIn profile ──► Home ──► Sprint page
```

---

## 1. Home `/`

**Label:** none (the site header already shows the name)

**Headline**
Get one AI use case working on your Microsoft 365 in two weeks.

**Subheadline**
No new licences, no production data. Your risk and IT teams see it working before anyone commits.

**Proof line (small, under the button):** Last build: a bank's analytics assistant, 8 workflows, $1.60 per run.

*Simplified 2026-12-01 after a /hormozi review: one headline, one sentence, one button, one small line, three
text sizes. The "budget, licences, list of ideas" paragraph moves to the top of the problem section and the
Siemens Gamesa credibility line to About.*

**Button:** See the AI Prototype Sprint → `/ai-prototype-sprint`
**Text link:** Not sure where to start? Take the 5-minute readiness check → `/readiness-check`

---

**Label:** RECENT WORK

**Knowledge Assistant for a bank's analytics teams**
An assistant in Teams that captures lessons and code when a task closes and makes them searchable only after the
head of department approves them. Built on the bank's existing Microsoft 365, with no new licences.

Three number cards: **8** workflows tested end to end · **0** new licences · **$1.60** per full run

Text link: Read the case → `/cases/knowledge-assistant`

---

**Label:** HOW I WORK

Three short cards:

**The simplest solution that works**
Most requests for an "agent" are better solved by a fixed workflow with one AI step in the right place.

**People approve, the system acts**
Anything that changes data or reaches a customer passes a person first.

**You own everything**
Code, configuration and documentation are handed over. No lock-in.

---

**Label:** ABOUT

*Photo, black and white.*

I am Aleksandrs Graholskis. I have worked in enterprise architecture and IT transformation for more than 15 years.
At Siemens Gamesa, I chaired the Architecture Review Board for a 25,000-person organisation and led programmes such
as a €2.5M customer platform. After that, I ran my own consultancy for five years, working with companies in
logistics, healthcare and e-commerce.

Today I build AI solutions myself. I also build my own AI products, such as a
[video production platform](/cases/content-factory), and publish open-source tools on GitHub.

LinkedIn ↗ · GitHub ↗

---

**Label:** FREE TOOLS

Two small cards, below the proof:

**10-Point AI Readiness Check** · free, 5 minutes
Find out what would stop your first AI use case before you start. → `/readiness-check`

**AI Problem Board** · free
A two-week check your team runs before you approve an AI idea. → `/ai-problem-board`

---

**Final block**

**Have one process you would like to see working with AI?**
Book a 30-minute call. I will tell you honestly whether a Sprint makes sense for it.

**Button:** Book a 30-minute call
*Under the button (small):* Pick a time, answer 3 short questions, and I will tell you honestly whether a Sprint fits.

*Footer:* email · LinkedIn · Privacy · © 2026 Aleksandrs Graholskis

---

## 2. Sprint `/ai-prototype-sprint`

Copy in `landing-page.md`. Changes now that the rest of the site exists:
- About section: use the bio from the home page (done in `landing-page.md`).
- "Not ready yet?" readiness check card: link to `/readiness-check`.
- Case study: link "Read the full case" to `/cases/knowledge-assistant`.
- No navigation bar on this page.

---

## 3. 10-Point AI Readiness Check `/readiness-check`

This page follows Daniel Priestley's assessment landing page exactly: hook, value proposition with three areas,
credibility, call to action. No navigation.

### Landing page

**Name:** The 10-Point AI Readiness Check for Microsoft 365. *Test against "AI Readiness Scorecard" if traffic
allows; the name changes demand more than the contents.*

**Headline (readiness hook)**
Is your team ready to build its first AI use case on Microsoft 365?

*Alternative to test (frustration hook):* Frustrated that the AI budget is approved, but nothing is running on your
own processes yet?

**Subheadline**
Answer 15 questions to find out what would stop your first use case, and what to do about it.

**Button:** Start the check

**Value proposition**
The check measures your readiness in three areas:

**01 · Platform and access**
Licences, environments and who is allowed to build. The blocker most teams find too late.

**02 · Use case and data**
Whether you have one problem with an owner, a number attached and data the tool can reach.

**03 · People and governance**
Whether risk knows about it, where people approve, and whether your team knows what AI can and cannot do.

**Credibility**
Built by Aleksandrs Graholskis, former chair of the Architecture Review Board at Siemens Gamesa, who builds AI
prototypes on Microsoft 365 for regulated organisations. The questions come from real projects, and from the blockers
teams usually find too late.

*Optional statistic:* 80%+ of AI projects fail by some estimates, and the most common root cause is a misunderstood
problem, not the technology (RAND, 2024).

**Call to action**
**Start the check.** It takes 5 minutes, it is free, and you get your score with three recommendations
immediately.

### Questions

**Contact:** name and work email (required), company, phone (optional).

**Part 1: ten readiness questions** (Yes / No / Not sure; one point per Yes)

*Platform and access*
1. At least one person on your team has a Copilot Studio or Power Platform licence, or a trial.
2. You have a Power Platform environment for building and testing, separate from production.
3. Someone on your team is allowed to create apps, flows or agents.
4. Your Power Platform data policies are defined, and the team knows what they allow.

*Use case and data*
5. You have one AI use case agreed with a named business owner.
6. The process has a number you measure today, such as hours, errors or cycle time.
7. The documents or data the use case needs are in Microsoft 365 or can be reached from it.

*People and governance*
8. Risk or compliance knows about the use case and has said what they need to see.
9. You have agreed where a person must approve before AI output is used.
10. Your team can explain the difference between a fixed workflow and an AI "agent".

**Part 2: five questions about you** (not scored)

11. Which best describes where you are today?
    Exploring what AI could do · We have a list of ideas · One use case is chosen · A prototype exists ·
    A pilot is running
12. What would you most like to have in 90 days?
    A clear view of what AI can do for us · Our first use case chosen · A working prototype to show stakeholders ·
    A pilot on live data
13. What is the biggest obstacle today?
    No access to the platform · Not sure which use case · No time or skills in the team · Risk or IT approval ·
    Budget
14. Which kind of help would suit you best?
    Free materials, we will do it ourselves · A session for our team · Someone to build a prototype with us ·
    Someone to lead the whole project
15. Is there anything else I should know?

### Results page

**Big reveal** (score out of 10, with a simple gauge)

- **0 to 4 · Early.** You are not ready to build yet, and that is normal. The good news: most of the gaps are
  decisions, not technology.
- **5 to 7 · Getting there.** You have parts of the foundation. One or two gaps would stop a first use case, and
  they are worth closing now.
- **8 to 10 · Ready to build.** The foundation is in place. The fastest way forward is to build one use case and
  show it working.

**Three insights** (one per area, the text depends on the answers)

- *Platform and access, gaps found:* "Nobody on your team can build on the platform yet. This is the blocker most
  teams find too late. Ask IT for one build environment and maker access for two people. It is usually a small
  change once someone asks."
- *Platform and access, no gaps:* "Your platform is ready. Many teams lose months here, and you will not."
- *Use case and data, gaps found:* "You do not yet have one problem with an owner and a number. Start there.
  Without it, a prototype has nothing to prove."
- *Use case and data, no gaps:* "You have a use case worth building. Keep it narrow: one process, one team."
- *People and governance, gaps found:* "Risk has not seen anything yet. Involve them before the build, not after.
  Ask what they would need to see to approve a pilot."
- *People and governance, no gaps:* "Your governance is ahead of most organisations. Use it as an argument for
  moving faster."

**Next step** (depends on questions 12 and 14)

- *Wants a prototype or someone to lead (Q12 prototype or pilot, or Q14 build or lead):*
  "You are a good fit for the 2-Week AI Prototype Sprint: one use case built on your Microsoft 365, then shown and
  tested by your team." **Button:** Book a 30-minute call. Text link: See the Sprint.
- *Wants a session or a first use case (Q12 first use case, or Q14 session):*
  "The AI Starting Point Briefing gives your team a ranked shortlist of 3 use cases and a readiness gap list in two
  hours. €980, credited against a Sprint." **Button:** Book a 30-minute call.
- *Wants to do it themselves (Q14 free materials):*
  "Start with the free AI Problem Board. It helps your team check one AI idea in two weeks before anyone approves a
  budget." **Button:** Download the free board.

*Bottom of the results page:* email, LinkedIn, link to the home page.

---

## 4. AI Problem Board `/ai-problem-board`

Keep almost all of the current page: the hero, the research numbers, what it is, how it works, the warehouse
example and what it asks of you. Change only these parts.

**Hero buttons (replace the three buttons)**
**Button:** Download the free board
**Text link:** Or book a call to talk about your idea

**"What it is" paragraph, second sentence**
Replace "It is the method I use in my workshops, packaged so your team can run it without me." with:
"It is the method I use with clients to choose what to build, packaged so your team can run it without me."

**"What you risk" paragraph**
Replace the last two sentences with:
"The worst outcome is two weeks spent and a documented 'stop'. That is still cheaper than a pilot that goes nowhere."

**Replace the whole "Choose your path" section with:**

**Label:** GET THE BOARD

**Free · email required**
The blank board, a one-page overview and the technique selector.
**Button:** Download the free board

**Label:** WHEN AN IDEA SURVIVES

**Your top idea, working in two weeks**
If the board ends with an AI use case worth testing, the next step is to see it working. In the 2-Week AI Prototype
Sprint, I build it on your Microsoft 365, in a sandbox with synthetic data, and your team tests it in a 4-hour
workshop. €7,900 fixed, and you do not pay the second half if it does not work end to end.
**Button:** Book a 30-minute call · Text link: See the Sprint

**Free board delivery email (new)**
Subject: Your AI Problem Board
"Here is the board, the one-page overview and the technique selector. Start with column 1: which number hurts most,
and what must not get worse while you fix it. If an AI use case survives the two weeks and you want to see it
working, reply to this email or book a call: [Calendly link]. Aleksandrs"

---

## 5. Case study `/cases/knowledge-assistant`

**Back link:** ← All work

**Label:** CASE · BANKING · MICROSOFT 365

**Headline**
A knowledge assistant that only answers from approved work

**Facts row (mono):**
Client: a bank's analytics teams (not named) · Role: solution designer and sole builder · Platform: Microsoft 365,
Copilot Studio, Power Automate, SharePoint, Teams · Period: November 2026

**The problem**
Analytics teams in a bank repeated work that had been done before: model updates, management reports,
categorisation changes. Lessons stayed in people's heads and code stayed in task folders. When the next similar task
started, nobody found either.

Generic "chat with your documents" tools did not solve this. They answer from whatever is indexed, including
unfinished and unreviewed work, and they do not capture anything new. The bank needed to see, in a workshop, that
knowledge can be captured at the end of a task, reviewed by a person and reused at the start of the next one, on its
existing Microsoft 365 and without new licences.

**What I built**
An assistant in Teams, backed by SharePoint and Power Automate, that supports the full life of a task:

- **Ask:** answers only from approved case cards, code cards and playbooks, with the source cited. Says so when
  nothing relevant exists.
- **Start a task:** registers it, creates its folder from a template, returns the playbook and the closest past case.
- **Close a task:** asks the retrospective questions and drafts a case card. The owner confirms, and nothing is
  invented.
- **Code cards:** SQL and notebooks become searchable snippets. An AI step describes each one and removes secrets
  and customer IDs. The code itself stays unchanged.
- **Approve:** the head of department approves everything in one Teams approval. Nothing is searchable before that.
- **Live changes:** answers about recent changes from source control, with change IDs and links.

**Key decisions**
- **The AI decides, the workflows act.** The assistant understands the question and picks a tool. Every step that
  changes data is a fixed workflow that ends with a person confirming or approving.
- **Knowledge only after approval.** Drafts are excluded from search. I also switched off access to users' mail and
  chats, so answers cannot come from unreviewed sources.
- **Identity from the platform, not the chat.** Access checks cannot be manipulated from a prompt.
- **Portable by design.** One solution, settings as variables, SharePoint built by script, so the bank can install it
  in its own environment.

**Results**
Three number cards: **8** workflows tested end to end with three user roles · **0** new licences to run it ·
**$1.60** measured cost of one full run

- 11 of the 19 capabilities in the target design built, 7 partly, with a clear path to a pilot.
- A deployment guide and scripts, so the bank can install it without me or any AI coding tool.
- A cleaned reference version published on GitHub.

[Client quote, once available.]

**What this means for your team**
The same approach works for most knowledge-heavy teams on Microsoft 365: one process, a fixed workflow with AI only
where it adds value, human approval, and measured cost. That is what the Sprint delivers in two weeks.

**Button:** Book a 30-minute call · Text link: See the Sprint · GitHub ↗
*Under the button (small):* Pick a time, answer 3 short questions, and I will tell you honestly whether a Sprint fits.

---

## 6. After booking `/call/thanks`

*(Set as the Calendly redirect after booking.)*

**Headline:** Your call is booked

**Text**
You will get a calendar invitation with the link in a few minutes.

To make the 30 minutes useful, please think about one process you would like to see working with AI:
- What does the team do today, and where does time go?
- Is there a number attached, such as hours a week, errors or turnaround time?
- Who would need to say yes to a pilot?

If you have not done it yet, the 5-minute readiness check gives us a good starting point. → `/readiness-check`

Talk soon,
Aleksandrs

---

## 7. Privacy `/privacy`

Not copy to write by hand. Needed because the readiness check, the board download and the contact form collect names and
emails. Generate it with a GDPR policy generator or have it checked, and include:
- Who you are: name or company, address, registration and VAT numbers, contact email.
- What is collected (readiness check answers, contact form, board downloads, Calendly bookings), why, and how long it is
  kept.
- Processors: ScoreApp or the form tool, Calendly, the email tool, hosting and analytics.
- The visitor's rights and how to use them.

---

## 8. Pages kept but not promoted

**`/cases/content-factory`:** no change to the copy. Change the back link from "← All cases" to "← Home". Link to it
only from the About text.

**`/ai-capability-matrix`:** no change to the content. Add one line at the end:
"Want a quicker answer for your first use case? The 5-minute readiness check checks the parts that matter
before you build." **Text link:** Take the check → `/readiness-check`
Remove it from the home page and navigation.
