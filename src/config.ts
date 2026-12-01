// ----------------------------------------------------------------------------
// One place for everything that is a placeholder or will change.
// Anything marked TODO needs a real value before launch.
// ----------------------------------------------------------------------------

// ---- TODO: placeholders -----------------------------------------------------

/** TODO: your calendar booking link (Cal.com, Calendly, Google). Empty = "Book a call" jumps to the contact form. */
export const calendarUrl = "https://calendly.com/aleksandrs-graholskis/30min";

/** Public contact address (Namecheap forward to Gmail). Footer email icon, legal pages, form fallback. */
export const contactEmail = "contact@graholskis.com";

/** TODO: free Web3Forms access key (https://web3forms.com, enter your email, they send the key).
 *  The key is public by design. Empty = the forms open an email instead. */
export const web3formsKey = "dfac6104-175f-43c5-ac0b-e7d1e56b6c47";

/** TODO: confirm profile URLs. */
export const links = {
  linkedin: "https://www.linkedin.com/in/aleksandrs-graholskis/",
  github: "https://github.com/gobokobok",
  youtube: "https://www.youtube.com/@GraholskisAI", // empty = hidden
};

/** TODO: your portrait. Put the file in /public (for example /public/aleksandrs.webp) and set src to "/aleksandrs.webp".
 *  Empty src shows a grey placeholder frame. Recommended: 1440 x 1800 px (4:5). */
export const heroPhoto = { src: "/images/aleksandrs.webp", alt: "Aleksandrs Graholskis" };

/** TODO: confirm. Used on the privacy policy and terms of use pages. */
export const legal = {
  owner: "Aleksandrs Graholskis",
  country: "Latvia",
  updated: "1 December 2026",
};

/** TODO: base domain for live tools on subdomains. */
export const domain = "graholskis.com";

// ---- Site -------------------------------------------------------------------

export const site = {
  name: "Aleksandrs Graholskis",
  role: "AI Architect",
  tagline: "I build working AI prototypes on Microsoft 365 for teams in regulated organisations, in two weeks.",
};

/** Primary call to action. Goes to the calendar when set, otherwise to the contact form. */
export const bookHref = calendarUrl || "/#contact";
export const bookLabel = "Book a 30-minute call";

/** Under every booking button. */
export const bookNote = "Pick a time, answer 3 short questions, and I will tell you honestly whether a Sprint fits.";

// ---- Navigation -------------------------------------------------------------

/** Rebuild 2026-12-01: Sprint · Work · About, then the call button. */
export const nav = [
  { href: "/ai-prototype-sprint", label: "Sprint" },
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
];

/** Footer menu. */
export const footerNav = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
];

// ---- Background -------------------------------------------------------------

export const background =
  "Before AI, I spent four years as Enterprise Architect at Siemens Gamesa, chaired the Architecture Review Board and led programmes including a €2.5M customer platform. I also ran my own consultancy across logistics, healthcare and e-commerce. TOGAF certified, MSc Economics.";

// ---- Earlier work -----------------------------------------------------------

export interface EarlierItem {
  title: string;
  summary: string;
  href?: string;
}

export const earlierWork: EarlierItem[] = [
  {
    title: "Equipment tracking with IoT devices",
    summary: "From a 20-line requirements list to an RFID business case with over €500K in identified annual savings.",
    href: "/cases/industrial-iot",
  },
  {
    title: "Enterprise IAM, aligned onboarding and offboarding",
    summary: "A governed identity lifecycle for employees and external users across a 25,000-person organisation.",
    href: "/cases/enterprise-iam",
  },
];
