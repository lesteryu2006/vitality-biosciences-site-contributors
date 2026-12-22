/**
 * Facts and text for Vitality Biosciences Bay Area, taken from the Google Site (audit in docs/google-site-audit.md)
 * with Vitality's wording rules applied: members (never students), parent/legal guardian, Coach.
 */

export const SITE = {
  name: "Vitality Biosciences Bay Area",
  short: "Vitality Biosciences",
  motto: "Starting Lives of Leadership and Service",
  place: "Fremont, California",
  founded: 2022,
  email: "vitalitybiosciences@gmail.com",
  instagram: "https://www.instagram.com/vitalitybiosciences/",
  facebook: "https://www.facebook.com/profile.php?id=61592191730505",
  institute: "https://www.vitalityinstitute.org",
};

const PORTAL = "https://portal.vitalitybiosciences.org";
export const LINKS = {
  portal: PORTAL,
  signIn: `${PORTAL}/login`,
  application: `${PORTAL}/p/biosciences`,
  aid: `${PORTAL}/aid/estimate`,
  research: `${PORTAL}/research`, // Not linked until members have published research there.
  privacy: `${PORTAL}/privacy`,
  terms: `${PORTAL}/terms`,
  interestForm: "https://docs.google.com/forms/d/e/1FAIpQLSdGdgWD9wVl-8nWpcMfq-fIDJ2t16x544tSNGDHzaUd8Xsl6A/viewform",
  workshopForm: "https://docs.google.com/forms/d/e/1FAIpQLSc86by7xjgHrLvs79p38PXAYVtk_cX-9VOWic4ASn8GLP5SkQ/viewform",
  handbookPdf: "https://drive.google.com/file/d/12wqzhxjOB6-3sd2HYTy-2rHV_cl38txM/view",
};

export const mail = (subject: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

/** Admissions state shown in the banner and on Admissions: the next season's applications, coming soon. */
export const ADMISSIONS = { season: "2027–28", open: false };

export type NavItem = { label: string; href: string; external?: boolean };
export type NavGroup = { label: string; href?: string; items?: NavItem[] };
/** Menus: who Vitality is, the work members do (with News), how to join; then Support. */
export const NAV: NavGroup[] = [
  {
    label: "About",
    items: [
      { label: "About Vitality", href: "/about" },
      { label: "Offer Of Vitality", href: "/offer" },
      { label: "Roster", href: "/roster" },
    ],
  },
  {
    label: "Our Work",
    items: [
      { label: "Research", href: "/research" },
      { label: "Competitions", href: "/competitions" },
      { label: "News", href: "/news" },
      { label: "Workshops", href: "/workshops" },
    ],
  },
  {
    label: "Admissions",
    items: [
      { label: "How To Apply", href: "/apply" },
      { label: "Handbook", href: "/handbook" },
    ],
  },
  { label: "Support", href: "/support" },
];
export const navGroup = (label: string) => NAV.find((n) => n.label === label)!;

export const MISSION = {
  lead:
    "Vitality is an independent nonprofit run by its members. They run a public charity, a BSL-2 biotech lab, an interdisciplinary research group and a competition team, guided by Vitality alumni and partner organizations, and every project they take on must do good in the world.",
  body: [
    "Founded in 2022, Vitality runs year-round, from June to June.",
  ],
};

export const PILLARS = {
  intro: "The three pillars are each member’s responsibilities in Vitality. We do not expect perfection; we expect members to keep improving.",
  promise: "Science asks how life works. Service answers why it\u00a0matters.",
  items: [
    {
      key: "science",
      title: "Science",
      icon: "flask",
      summary: "Members design their own research and run it themselves, with full use of the lab.",
      body:
        "Members create knowledge rather than receive it. Teams plan their own projects and lead every lab session, from pipettes to blot machines, with mentorship from Vitality alumni. Projects start in biology and reach into whatever fields a problem needs. Special opportunities are open only to members, from long-term wet labs to collaborations with partner organizations.",
    },
    {
      key: "leadership",
      title: "Leadership",
      icon: "columns",
      summary: "Members run Vitality. They choose one another’s roles and lead every meeting.",
      body:
        "No biology experience is required; what counts is what each member brings to the team. Members decide one another’s roles, share the work of service, projects, competitions and the lab equally, and give one another honest feedback. Each member answers to their team for preparation and participation.",
    },
    {
      key: "service",
      title: "Service",
      icon: "heart",
      summary: "Service comes first. Every project must answer a need in the community.",
      body:
        "We believe education of the heart matters as much as education of the mind. Members volunteer together, hold one another accountable, and choose projects that help people beyond the lab. All work in Vitality counts toward members’ service hours.",
    },
  ],
};

export const OFFER = {
  lines: [
    "To recognize that what hurts one teammate hurts us all.",
    "To recognize that, no matter what, we are always doing better than we deserve.",
    "To continually strive not just to meet expectations, but to surpass them.",
    "To build a standard for the appreciation of others’ work and the criticism of your own.",
    "To meet challenges head-on, knowing true potential lies beyond comfort.",
    "To explore deeply and embrace diverse perspectives in our big world.",
    "To make committed friends, who are to be leaders in all walks of life.",
    "To always have integrity, ensuring personal growth fuels our collective success.",
    "To prioritize the health of the heart, mind, and body, knowing true vitality begins within.",
    "To find our flow state, supporting our missions, each other, and humanity as a whole.",
  ],
  closing: "This is the offer of Vitality for a journey of vitality.",
};

/**
 * A person on the roster. `since` is the year their first season with Vitality began (2024 for 2024–25); `classOf` is the
 * year their class finishes school, left out while unknown. Both turn into this season's labels on the roster page
 * ("3rd Year", "Senior"), so they stay right when ROSTER_YEAR moves on.
 */
export type Person = { name: string; slug: string; roles: string[]; since: number; classOf?: number };
/** The year this roster's season began: 2026 for 2026–27. */
export const ROSTER_YEAR = 2026;
export const ROSTER: { committee: string; focus: string; people: Person[] }[] = [
  {
    committee: "Initiatives Committee",
    focus: "Events, travel, volunteering and admissions",
    people: [
      { name: "Cynthia Yu", slug: "cynthia-yu", roles: ["Captain", "Committee Chair"], since: 2024, classOf: 2027 },
      { name: "Mai-Ha Nghiem", slug: "mai-ha-nghiem", roles: ["Vice Captain"], since: 2024, classOf: 2027 },
      { name: "Haasini Beevarolu", slug: "haasini-beevarolu", roles: [], since: 2025, classOf: 2028 },
      { name: "Anushka Nigam", slug: "anushka-nigam", roles: [], since: 2026, classOf: 2029 },
      { name: "Sanvi Parikh", slug: "sanvi-parikh", roles: [], since: 2026, classOf: 2029 },
    ],
  },
  {
    committee: "Resources Committee",
    focus: "Budget, funding, equipment and records",
    people: [
      { name: "Kelly Lock", slug: "kelly-lock", roles: ["Committee Chair"], since: 2025, classOf: 2027 },
      { name: "Emma Zheng", slug: "emma-zheng", roles: [], since: 2025, classOf: 2028 },
      { name: "Ram Khandekar", slug: "ram-khandekar", roles: [], since: 2025, classOf: 2028 },
      { name: "Nathan Chiang", slug: "nathan-chiang", roles: [], since: 2026, classOf: 2028 },
      { name: "Moksha Yenganti", slug: "moksha-yenganti", roles: [], since: 2026, classOf: 2029 },
      { name: "Sai Shashank Kolakaluri", slug: "sai-shashank-kolakaluri", roles: [], since: 2026, classOf: 2029 },
    ],
  },
  {
    committee: "Communications Committee",
    focus: "Public communication, outreach and families",
    people: [
      { name: "Geetika Maheshwari", slug: "geetika-maheshwari", roles: ["Secretary", "Committee Chair"], since: 2025, classOf: 2027 },
      { name: "Arundhati Jadhav", slug: "arundhati-jadhav", roles: [], since: 2025, classOf: 2028 },
      { name: "Kylie Baisa", slug: "kylie-baisa", roles: [], since: 2025, classOf: 2028 },
      { name: "Rithika Sathish", slug: "rithika-sathish", roles: [], since: 2025, classOf: 2028 },
      { name: "Tanya Lintu", slug: "tanya-lintu", roles: [], since: 2026, classOf: 2029 },
    ],
  },
];

export const COMPETITIONS = [
  {
    name: "Envirothon",
    kind: "Environmental Education Competition",
    focus: "Knowledge exams, field testing",
    photo: "/photos/ca-state-cover.webp",
    photoAlt: "Vitality's Mountain Goats with the 2026 California Envirothon trophy",
    results: [
      { place: "1st Overall", event: "2026 Envirothon CA State Championships", story: "ca-envirothon-2026" },
      { place: "17th of 42", event: "2026 NCF-Envirothon, Mississippi State University", story: "ncf-envirothon-2026" },
    ],
  },
  {
    name: "Forestry Challenge",
    kind: "Environmental Education Competition",
    focus: "Knowledge exams, field testing",
    photo: "/photos/forestry-team-sign.webp",
    photoAlt: "Vitality's two teams at Forestry Challenge orientation in Redwood Glen",
    results: [{ place: "1st and 4th of 31", event: "2026 Santa Cruz Forestry Challenge", story: "santa-cruz-forestry-challenge-2026" }],
  },
  {
    name: "CA NanoSystems Institute Nanovation Competition",
    kind: "Innovation Competition",
    focus: "Nanoscience, product design",
    photo: null,
    photoAlt: "CNSI Nanovation team",
    results: [],
  },
];

/**
 * Service Across Fields on Home: the fields Vitality's service reaches. Add, remove or reorder entries as the work
 * grows; the row fits as many as the width allows.
 */
export const FIELDS: { name: string; photo: string; position?: string }[] = [
  { name: "Education", photo: "/photos/workshop-jake-pipetting.webp", position: "center 30%" },
  { name: "Health", photo: "/photos/baykeeper-microscope.webp" },
  { name: "Environment", photo: "/photos/hab-cover.webp" },
  { name: "Energy", photo: "/photos/energy-field-substation.webp" },
  { name: "Food Security", photo: "/photos/cauliflower-grow-tent.webp" },
  { name: "Agriculture", photo: "/photos/leaf-farm-1.webp" },
  { name: "Community", photo: "/photos/park-hands-1.webp", position: "center 45%" },
];

export const FAQ = [
  {
    q: "What is the expected time commitment?",
    a: "Depending on the time of year, members spend 5 to 15 hours a week on competition entries, lab and field work, and committee tasks. Vitality can be balanced with other commitments, but every member must learn effective time management.",
  },
  {
    q: "What is the program timeline?",
    a: "Each season runs from June to June, usually aligned with the end of the school year in Fremont.",
  },
  {
    q: "Do I need to live in Fremont to apply?",
    a: "Generally yes; most of our work is in person. Unless you can make the drive to the lab several times a week, only apply if you live in or near Fremont. Vitality has other initiatives nationwide, with more coming to the Bay Area soon.",
  },
  {
    q: "What does Vitality cost?",
    a: "Membership dues are about $1,000 a season, plus travel expenses. Financial aid is available for genuine need; the estimator gives a first figure in a few minutes.",
    link: { label: "Estimate Aid", href: LINKS.aid },
  },
  {
    q: "What experience do I need?",
    a: "None. We want people who genuinely want to serve humanity, to learn, and to take on a rare opportunity.",
  },
];
