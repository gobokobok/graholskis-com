# Landing page: graholskis.com/ai-prototype-sprint

*Draft 1 (2026-12-01). Copy and structure for the Sprint landing page. Design: Monochrome Console, section 9
(one column, 720–780 px, mono section labels, one accent button). No site navigation on this page: logo or name
top left, nothing else. One action throughout: "Book a 30-minute call". Items in [square brackets] are
placeholders.*

---

## Site structure

| Page | Job | Traffic from |
|---|---|---|
| `graholskis.com` | Who I am and the one thing I do. Short. Sends people to the Sprint page | LinkedIn profile, email signature, people who search my name |
| `graholskis.com/ai-prototype-sprint` | Convert: book a call. This page | Brochure, posts, outreach messages, talks, ads |
| `graholskis.com/readiness-check` (later) | Lead capture for people not ready yet | Posts, talks, the Sprint page |

**Booking questions in Calendly** (asked before the call, in the booking form): 1. Company, team and your role.
2. Which process would you like to see working with AI? 3. Who would decide on a Sprint, and when would you want
to start?

The Briefing has no page of its own. It is sold in the call and mentioned on the Sprint page.

---

## 1. Hero

**Headline**
A working AI prototype on your Microsoft 365, in two weeks

**Subheadline**
No new licences, no production data. Your risk and IT teams see it working before anything goes live.

**Button:** Book a 30-minute call

**Under the button (small, muted)**
€7,900 fixed, Second half only when it runs, Next start: [date], [2 of 3] founding places left
*(show "founding places left" only while it is true)*
Last build: a bank's analytics assistant, 8 workflows, $1.60 per run.

*Simplified 2026-12-01 after a /hormozi review: no label pill, one sentence under the headline, the bank result
as proof under the button. The Siemens Gamesa credibility line lives in About; "Pick a time, answer 3 short
questions…" stays under the later booking buttons.*

*Design note: everything above fits on one phone screen. No logo bar, no menu.*

---

## 2. The problem

<small>Label</small> THE PROBLEM

You have a list of use cases from last year's AI workshop. The Copilot licences are paid for, but nobody can show
what they do for your team. Risk has asked for something concrete, and there is nothing to show yet.

People still think AI means ChatGPT, and every automation is called an "agent". And when someone finally tries to
build something, it turns out nobody has access to the tools.

The gap is rarely the technology. It is choosing the right problem, getting the platform ready, and building
something small that works on your own stack, so the people who have to say yes can see it.

---

## 3. Where AI goes (card next to the problem)

<small>Label</small> Where AI goes

**20× fewer model calls** (large)

A bank categorises 1 million transactions a day. Merchant codes, a keyword list and fuzzy matching handle 95%. The
LLM sees only the 5% left, and a person checks what it is unsure about. Every decision traces back to a rule or a
logged answer.

Funnel (one row per step, the LLM row dark): 60% Merchant category codes · 25% Keyword list from past transactions ·
10% Fuzzy matching · 5% LLM, only on what is left · <1% A person checks what the LLM is unsure about

*Small:* Rules first, AI only where rules stop. Before we build, we agree the numbers that matter: accuracy, cost per
1,000 items and how much a person still reviews.

*Replaced the "€70,000 a year, example, one team" card on 2026-12-02 after a /board review (Hormozi, Priestley,
Koe): the offer stays Microsoft 365 only, the example names no platform and is labelled as an illustration (the
categorisation case was discussed with the bank, not built). The RAND line moved under the problem text. Bring back a
cost-of-inaction figure once a founding client gives a real number.*

## 4. Who it is for

<small>Label</small> WHO IT IS FOR

Heads of data, analytics and operations teams, and the transformation leads who support them, in banks, insurers
and other regulated organisations on Microsoft 365. You have budget and a mandate for AI, but no working example on
your own processes yet.

Not a fit if you want a large AI strategy programme, a company-wide training roll-out, or a vendor to run a platform
for you long term.

---

## 5. How it works

<small>Label</small> HOW IT WORKS

Three cards in a row (stacked on mobile):

**01 · Week 1 · Discovery and readiness**
We agree the use case and what "working" means. I walk through the process with your team and check licences,
environments, access and data policies.

**02 · Week 2 · Build in 5 days**
I build the prototype on your Microsoft 365, in a sandbox with realistic synthetic data. Nothing touches your
production systems. Mid-week check-in.

**03 · 4-hour workshop · Demo, next steps**
Live demo end to end. Then your team changes the prototype themselves: a new knowledge source, an adjusted step,
their own questions. We finish with cost, governance and the path to a pilot.


---

## 6. What you get

<small>Label</small> WHAT YOU GET

- A working prototype on Microsoft 365, demonstrated live
- All source code, configuration and templates, yours to keep
- A deployment guide, so your IT team can install it without me
- A running-cost estimate based on measured usage
- A readiness plan: the access, environments and policies IT must enable before a pilot
- A one-page pilot plan: scope, effort, risks and the decisions you need to make
- A recording of the demo for colleagues who missed the workshop

**What I need from you:** one named contact, sample documents or data structures (anonymised is fine), and 2 to 3
people from the team for the discovery and the workshop.

---

## 7. Price and guarantee

<small>Label</small> PRICE

Two cards side by side:

**€7,900**, fixed
50% at kick-off, 50% when the prototype runs.
*Founding clients:* the first [3] Sprints are €[4,900] in exchange for a case study and a reference call.

**It runs in your workshop, or I keep building**
If the prototype does not run the agreed process end to end in the workshop, I keep working on it at no extra cost,
for up to two more weeks. You pay the second half only when it runs.
If week one shows the use case cannot work on your platform, we stop there. You pay only the first half and keep
what week one produced: the process map, the numbers we agreed and a list of what would have to change.
This applies when the intake items arrive by the agreed date.
*(Changed 2026-12-03 after a /board consult: the old "no second payment" framing read as a risk to the first half.)*

**Button:** Book a 30-minute call
*Under the button (small):* Pick a time and answer 3 short questions about your team and the process.

---

## 8. Recent work

<small>Label</small> RECENT WORK

**Knowledge Assistant for a bank's analytics teams**

Analytics teams kept repeating work that had been done before. Lessons stayed in people's heads and code stayed in
task folders. Generic "chat with your documents" tools did not help, because they answer from whatever is indexed,
including unreviewed work.

I built a prototype on the bank's existing Microsoft 365: an assistant in Teams that registers tasks, suggests the
closest past case, captures lessons and code when a task closes, and makes them searchable only after the head of
department approves them.

Three number cards:
- **8** · workflows tested end to end
- **0** · new licences to run it
- **$1.60** · measured cost of a full run

Every step that changes data is a fixed workflow and ends with a person approving. The AI model is used only where
it adds value.

[Link: See the public reference version on GitHub]

[Client quote, once available. Ask the bank for one sentence about the workshop, without naming the bank. Add each
founding client's quote here as soon as you have it.]

---

## 9. Not ready yet?

<small>Label</small> NOT READY YET?

Two cards:

**10-Point AI Readiness Check** · free, 5 minutes
Ten questions on licences, platform access, who can build and data policies. You get a score and the gaps that
would stop a first use case.
[Text link: Take the check] *(hide this card until the check exists)*

**AI Starting Point Briefing** · €980, 2 hours
A session for your team: what AI can and cannot do for your work, a ranked shortlist of 3 use cases, and a readiness
gap list. Credited in full against a Sprint booked within 30 days.
[Text link: Ask about the Briefing] *(goes to the same booking page)*

---

## 10. After the Sprint

<small>Label</small> AFTER THE SPRINT

**Pilot.** The prototype built in your environment on live data, by me or by your developers with me leading. Two
phases, each at a fixed price with a decision at the end. You can stop after any phase and keep everything built so
far.

**Builder clinic.** A monthly session for your internal builders, as Copilot Studio and Power Platform keep
changing.

---

## 11. About me

<small>Label</small> ABOUT

*Photo: black and white, rounded corners.*

I am Aleksandrs Graholskis. I have worked in enterprise architecture and IT transformation for more than 15 years.
At Siemens Gamesa, I chaired the Architecture Review Board for a 25,000-person organisation and led programmes such
as a €2.5M customer platform. After that, I ran my own consultancy for five years.

I design and build the solutions myself, and I keep them as simple as the problem allows. Most requests for an
"agent" are better solved by a fixed workflow with one AI step in the right place. It is cheaper, easier to test
and easier to explain to a risk function. People approve, the system acts, and you own everything that is built.

[Link: LinkedIn]

---

## 12. Questions (collapsed, click to open)

<small>Label</small> QUESTIONS

**Do you need access to our systems or real data?**
Not for the Sprint. It uses a sandbox with synthetic data that matches your structures. Access to your environment
and live data is arranged with IT and security only in the pilot.

**Our people do not have Power Platform access yet. Can we still do a Sprint?**
Yes. The build happens in my sandbox, and the readiness plan tells your IT team what to enable. For the hands-on part
we agree in the intake whether your team works in my sandbox or I make the changes while they decide what to change.

**We do not use Microsoft 365. Is this for us?**
Probably not in this form. Ask anyway, and I will tell you honestly if there is a fit.

**Who owns the code?**
You do. Everything is handed over with documentation.

**Why a fixed price and not day rates?**
Because you are buying a result, not my hours, and a fixed price is easier to approve. If the scope changes, we
agree the change in writing before any extra work starts.

**What if the use case turns out not to work?**
That is a useful result, and it is much cheaper to learn it in two weeks than in a six-month project. See the
guarantee above.

---

## 13. Final call to action

**Find out if a Sprint fits your team**

A 30-minute call. We look at your team, your platform and where AI could help, and I tell you whether a Sprint, a
Briefing or neither is the right next step.

**Button:** Book a 30-minute call
*Under the button (small):* Pick a time and answer 3 short questions about your team and the process.

[email] · [LinkedIn]

*Footer (mono, faint): Prices exclude VAT · © 2026 Aleksandrs Graholskis*

---
---

## Home page: graholskis.com (short)

<small>Label</small> ALEKSANDRS GRAHOLSKIS

**Headline:** I build working AI prototypes on Microsoft 365 for teams in regulated organisations

**Text:** [One sentence of background.] I help data, analytics and operations teams go from "we should do something
with AI" to a working tool their risk and IT functions can review, in two weeks.

**Primary button:** See the AI Prototype Sprint → `/ai-prototype-sprint`

**Proof row (three mono-labelled numbers):** 8 workflows · 0 new licences · $1.60 per full run

**Recent work:** one card, Knowledge Assistant, linking to the Sprint page section and GitHub

**Writing:** [latest 3 LinkedIn posts or articles] *(optional, add when there is a steady flow)*

**Contact:** email · LinkedIn

Nothing else. Other projects go on LinkedIn, not here.
