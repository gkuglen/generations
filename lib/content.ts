/**
 * Central content for the "Generations in Color" proposal.
 *
 * Everything the presentation displays lives here so titles, copy, pilot
 * assumptions, precedents, timeline phases, and impact measures can be edited
 * without touching the components. The project name is provisional.
 */

export const site = {
  projectName: "Generations in Color",
  provisionalNameNote: "Project name is provisional and easy to change.",
  tagline: "An Intergenerational Public Art Initiative",
  location: "Alameda, California",
  intro:
    "A framework for building community through public art. We pair experienced local artists with young people to design and paint public artwork across Alameda — starting with utility boxes.",
  primaryMessage: "Creating art. Building relationships. Strengthening community.",
  secondaryMessage:
    "Public art is often measured by what we install. We believe it should also be measured by the relationships it creates.",
  presentedTo: "Alameda Arts Commission & City Stakeholders",
  navInvitation: "Explore the initiative as a journey, not a website.",
}

/* ------------------------- Priority badges --------------------------- */
/** Subtle labels connecting sections to Arts Commission priorities. */
export const priorityBadges = {
  participation: "Supports Community Participation",
  capacity: "Builds Local Artist Capacity",
  equity: "Advances Cultural Equity",
  identity: "Strengthens Neighborhood Identity",
  programming: "Expands Free Community Programming",
  access: "Accessible Public Art",
} as const

export type PriorityBadge = (typeof priorityBadges)[keyof typeof priorityBadges]

/* --------------------------- Journey phases -------------------------- */
export type PhaseId = "discover" | "learn" | "collaborate" | "create" | "grow"

export type Phase = {
  id: PhaseId
  name: string
  tagline: string
  blurb: string
  sub: string[]
}

/** The five movements of the experience — the exhibition's "rooms." */
export const phases: Phase[] = [
  {
    id: "discover",
    name: "Discover",
    tagline: "The opportunity & the vision",
    blurb: "Why this initiative exists, what we believe, and the framework that holds it together.",
    sub: ["The opportunity", "The vision", "Why this matters"],
  },
  {
    id: "learn",
    name: "Learn",
    tagline: "Mentorship, workshops & capacity",
    blurb: "Building local knowledge that stays in Alameda long after the paint dries.",
    sub: ["Community workshops", "Artist demonstrations", "Mentorship", "Technical knowledge", "Capacity building"],
  },
  {
    id: "collaborate",
    name: "Collaborate",
    tagline: "Artists & youth, designing together",
    blurb: "How teams form, engage neighborhoods, and develop concepts side by side.",
    sub: ["Pair artists & youth", "Neighborhood engagement", "Design together", "Develop concepts"],
  },
  {
    id: "create",
    name: "Create",
    tagline: "Paint, celebrate, reveal",
    blurb: "Bringing collaborative artwork into public space and celebrating it together.",
    sub: ["Paint", "Celebrate", "Install", "Reveal"],
  },
  {
    id: "grow",
    name: "Grow",
    tagline: "Stories, network & what comes next",
    blurb: "A living network that grows stronger with every project and every relationship.",
    sub: ["Stories", "Community Knowledge Network", "Future artists & mentors", "Additional public art"],
  },
]

export type SectionId =
  | "idea"
  | "philosophy"
  | "why"
  | "pillars"
  | "mentors"
  | "workshops"
  | "knowledge"
  | "how"
  | "benefits"
  | "pilot"
  | "inspiration"
  | "timeline"
  | "network"
  | "companion"
  | "success"
  | "dashboard"
  | "partnerships"
  | "alignment"
  | "vision"
  | "approval"

export type SectionMeta = {
  id: SectionId
  number: string
  title: string
  kicker: string
  phase: PhaseId
  badge?: PriorityBadge
}

/** The primary sections, grouped by journey phase, in narrative order. */
export const sections: SectionMeta[] = [
  // Discover
  { id: "idea", number: "01", title: "The Idea", kicker: "The opportunity", phase: "discover", badge: priorityBadges.participation },
  { id: "philosophy", number: "02", title: "Guiding Philosophy", kicker: "What we believe", phase: "discover" },
  { id: "why", number: "03", title: "Why It Matters", kicker: "Purpose", phase: "discover" },
  { id: "pillars", number: "04", title: "Four Program Pillars", kicker: "The framework", phase: "discover" },
  // Learn
  { id: "mentors", number: "05", title: "Community Art Mentors", kicker: "Building local capacity", phase: "learn", badge: priorityBadges.capacity },
  { id: "workshops", number: "06", title: "Community Workshops", kicker: "Shared knowledge", phase: "learn", badge: priorityBadges.programming },
  { id: "knowledge", number: "07", title: "Knowledge Sharing", kicker: "Institutional memory", phase: "learn" },
  // Collaborate
  { id: "how", number: "08", title: "How Teams Work Together", kicker: "The journey", phase: "collaborate" },
  { id: "benefits", number: "09", title: "Community Benefits", kicker: "Impact", phase: "collaborate", badge: priorityBadges.equity },
  // Create
  { id: "pilot", number: "10", title: "The Pilot Program", kicker: "First phase", phase: "create" },
  { id: "inspiration", number: "11", title: "Inspiration & Precedents", kicker: "A proven model", phase: "create" },
  { id: "timeline", number: "12", title: "Timeline", kicker: "Phases", phase: "create" },
  // Grow
  { id: "network", number: "13", title: "Community Knowledge Network", kicker: "A growing network", phase: "grow", badge: priorityBadges.identity },
  { id: "companion", number: "14", title: "Digital Companion", kicker: "The story behind each artwork", phase: "grow", badge: priorityBadges.access },
  { id: "success", number: "15", title: "Measuring Community", kicker: "Outcomes", phase: "grow" },
  { id: "dashboard", number: "16", title: "Community Dashboard", kicker: "A future phase", phase: "grow" },
  { id: "partnerships", number: "17", title: "Partners & Sponsors", kicker: "Working together", phase: "grow" },
  { id: "alignment", number: "18", title: "Commission Alignment", kicker: "Shared priorities", phase: "grow" },
  { id: "vision", number: "19", title: "Long-Term Vision", kicker: "Beyond the boxes", phase: "grow" },
  { id: "approval", number: "20", title: "Approval & Next Steps", kicker: "The request", phase: "grow" },
]

/** Sections belonging to a given phase, in order. */
export function sectionsByPhase(phaseId: PhaseId): SectionMeta[] {
  return sections.filter((s) => s.phase === phaseId)
}

/* ------------------------------ The Idea ------------------------------ */
export const idea = {
  heading: "This isn't a utility box project. It's a framework for building community through art.",
  lead: "Alameda is home to talented artists, creative young people, and neighborhoods ready for more visible public art. This initiative pairs experienced local artists with young people to collaboratively design and paint public artwork throughout the community.",
  body: "The utility boxes are the first implementation of a broader vision. The project uses collaborative art as a catalyst for mentorship, creativity, community participation, and stronger intergenerational relationships — leaving behind not only public artwork, but a lasting network of artists, participants, neighborhoods, partners, and stories.",
  transforms: {
    title: "Each utility box becomes:",
    items: [
      "A collaborative canvas",
      "A mentorship opportunity",
      "A neighborhood landmark",
      "An expression of local identity",
      "A story created between generations",
    ],
  },
  differentiator: {
    label: "What makes it different",
    body: "Many utility box mural programs focus primarily on beautification. This initiative begins with relationships. The murals are the visible result of a larger community experience involving mentorship, collaboration, learning, and shared accomplishment.",
    statement: "Public art becomes public connection.",
  },
}

/* --------------------------- Guiding Philosophy ---------------------- */
export const philosophy = {
  heading: "What we believe",
  lead: "These core beliefs shape every part of the initiative — from how teams are formed to how success is understood.",
  statement:
    "Public art should be measured not only by what we install, but by the relationships it creates.",
  beliefs: [
    {
      title: "The relationships are the outcome",
      body: "Traditional public art leaves behind artwork. This initiative leaves behind artwork, relationships, stories, mentorship, and an evolving creative community.",
    },
    {
      title: "The process is part of the artwork",
      body: "The conversations, sketches, mentorship, shared experiences, and celebrations are as valuable as the finished mural itself.",
    },
    {
      title: "The artwork reveals the community",
      body: "Rather than simply decorating public infrastructure, each mural makes visible the people, relationships, creativity, and shared experiences that already exist within Alameda.",
    },
  ],
}

/* --------------------------- Why It Matters --------------------------- */
export const why = {
  heading: "Why it matters",
  lead: "The program is framed around opportunity and connection — not deficits.",
  columns: [
    {
      title: "For young people",
      body: "Young people spend much of their time surrounded by screens, information, and digital communication. They benefit from opportunities for hands-on creativity, mentorship, personal connection, and meaningful participation in their community.",
    },
    {
      title: "For experienced artists",
      body: "Experienced artists possess knowledge, stories, and creative perspectives that can inspire younger people — and a meaningful way to contribute to Alameda's artistic legacy.",
    },
    {
      title: "For the neighborhood",
      body: "Public artwork made together becomes a shared landmark: a visible reminder that this community invests in its people and its streets.",
    },
  ],
  note: "This is a positive, strengths-based program. It does not make medical claims or present digital communication as the sole cause of youth stress.",
}

/* ------------------------ Four Program Pillars ------------------------ */
export const pillars = {
  heading: "Four pillars hold the framework together.",
  lead: "Every project — beginning with utility boxes — advances the same four goals. They keep the initiative focused on people, not just paint.",
  items: [
    {
      id: "connect",
      name: "Connect",
      body: "Bring together artists, youth, neighborhoods, organizations, businesses, volunteers, and families.",
    },
    {
      id: "learn",
      name: "Learn",
      body: "Teach artistic techniques, share knowledge, build confidence, and develop future leaders.",
    },
    {
      id: "create",
      name: "Create",
      body: "Collaboratively design and paint public artwork — and celebrate creativity together.",
    },
    {
      id: "grow",
      name: "Grow",
      body: "Expand relationships, knowledge, and future opportunities, strengthening Alameda's creative ecosystem.",
    },
  ],
}

/* --------------------- Community Art Mentors -------------------------- */
export const mentors = {
  heading: "We aim to leave behind more knowledge than we found.",
  lead: "Building local capacity is a primary objective. We recruit two to three experienced mural or utility-box artists to serve as Community Art Mentors.",
  principle: "Rather than painting every box themselves, mentors teach others.",
  provides: [
    "Technical demonstrations",
    "Coaching",
    "Consultation",
    "Quality guidance",
    "One-on-one mentorship",
  ],
  outcome:
    "The result is a growing group of confident local artists — including young people — who can lead future public art projects.",
}

/* ----------------------- Community Workshops -------------------------- */
export const workshops = {
  heading: "Free workshops, open to the whole community.",
  lead: "Several free workshops welcome everyone involved — and anyone curious. Every participant leaves with new, practical skills.",
  openTo: [
    "Participating artists",
    "Youth participants",
    "Volunteers",
    "Interested community members",
  ],
  topics: [
    "Preparing utility boxes",
    "Cleaning & sanding",
    "Priming",
    "Paint selection",
    "Brushes & rollers",
    "Weather considerations",
    "Public safety",
    "Masking",
    "Sealing",
    "Maintenance",
    "Documenting artwork",
  ],
  note: "Knowledge is shared throughout the community rather than held by a few.",
}

/* ------------------------- Knowledge Sharing -------------------------- */
export const knowledge = {
  heading: "Every artwork becomes a resource for the next.",
  lead: "Each completed project documents how it was made, so the city develops institutional knowledge instead of repeating the same learning process each time.",
  records: [
    "Materials used",
    "Primer",
    "Paint system",
    "Sealer",
    "Estimated hours",
    "Lessons learned",
    "Tips for future artists",
  ],
  outcome:
    "Over time, Alameda builds a shared library of practical know-how that makes every future public art effort faster, safer, and more durable.",
}

/* ----------------------- How It Works: journey ------------------------ */
export type JourneyStage = {
  id: string
  title: string
  what: string
  who: string
  purpose: string
  outcome: string
}

export const journey: JourneyStage[] = [
  {
    id: "recruit",
    title: "Recruit",
    what: "Invite experienced local artists and youth participants through schools, community organizations, arts groups, and neighborhood partners.",
    who: "Program organizers, schools, arts and community partners.",
    purpose: "Build a diverse, enthusiastic group of participants.",
    outcome: "A pool of artists and young people ready to collaborate.",
  },
  {
    id: "pair",
    title: "Pair",
    what: "Create artist-and-youth teams based on interests, availability, experience, and compatibility.",
    who: "Program coordinators, artists, and youth participants.",
    purpose: "Form teams positioned for strong, comfortable collaboration.",
    outcome: "Balanced teams or small groups ready to begin.",
  },
  {
    id: "discover",
    title: "Discover",
    what: "Teams meet, explore community themes, learn about the neighborhood, and discuss what they want their mural to communicate.",
    who: "Artist-and-youth teams, with community input.",
    purpose: "Ground the artwork in real local identity and shared ideas.",
    outcome: "A shared creative direction rooted in the community.",
  },
  {
    id: "design",
    title: "Design",
    what: "Each team develops a mural concept together, with the experienced artist providing guidance rather than creating the design alone.",
    who: "Artist-and-youth teams.",
    purpose: "Co-create a design that reflects both generations' voices.",
    outcome: "A finished, collaborative mural concept.",
  },
  {
    id: "review",
    title: "Review",
    what: "Designs are reviewed for safety, feasibility, community appropriateness, accessibility, and city requirements.",
    who: "City staff, Arts Commission, and program organizers.",
    purpose: "Ensure each design is appropriate and ready to paint.",
    outcome: "Approved designs cleared for painting.",
  },
  {
    id: "paint",
    title: "Paint",
    what: "Teams prepare and paint their assigned utility boxes with appropriate materials, supervision, and site-safety procedures.",
    who: "Artist-and-youth teams with supervision.",
    purpose: "Bring the collaborative concept to life in public space.",
    outcome: "Completed murals on utility boxes.",
  },
  {
    id: "celebrate",
    title: "Celebrate",
    what: "Hold a public unveiling or community art walk to recognize participants and share the stories behind the murals.",
    who: "Participants, families, partners, and the community.",
    purpose: "Honor the work and the relationships behind it.",
    outcome: "Public recognition and a shared community moment.",
  },
]

/* ----------------------- The Community Network ------------------------ */
export const network = {
  heading: "A growing cultural network, not a collection of murals.",
  lead: "Each completed artwork becomes another node in a city-wide network. Every new mural strengthens that network by creating new relationships and opportunities for collaboration.",
  centerLabel: "Each mural",
  nodes: [
    "Artists",
    "Youth participants",
    "Neighborhoods",
    "Schools",
    "Community organizations",
    "Volunteers",
    "Sponsors",
    "Residents",
  ],
  note: "The emphasis always remains on people rather than technology.",
}

/* ------------------------ Community Benefits -------------------------- */
export type BenefitAudience = {
  id: string
  label: string
  headline: string
  items: string[]
}

export const benefits: BenefitAudience[] = [
  {
    id: "youth",
    label: "For young people",
    headline: "Confidence, mentorship, and a visible sense of accomplishment.",
    items: [
      "Creative confidence",
      "Mentorship",
      "Collaboration skills",
      "Community participation",
      "Experience completing a public project",
      "A visible sense of accomplishment",
    ],
  },
  {
    id: "artists",
    label: "For experienced artists",
    headline: "A meaningful way to share knowledge and shape Alameda's legacy.",
    items: [
      "An opportunity to share knowledge",
      "Recognition within the community",
      "New creative perspectives",
      "Meaningful engagement with younger generations",
      "A way to contribute to Alameda's artistic legacy",
    ],
  },
  {
    id: "community",
    label: "For the community",
    headline: "More public art and stronger intergenerational relationships.",
    items: [
      "More public art",
      "Stronger intergenerational relationships",
      "Neighborhood identity and pride",
      "More engaging pedestrian environments",
      "Recognition of local artists and young creators",
      "A shared community story",
    ],
  },
]

/* ------------------------- Measuring Community ------------------------ */
export const success = {
  intro:
    "Most public art programs measure outputs. This initiative adds another way of understanding success: measuring relationships alongside artwork.",
  outputs: {
    title: "Traditional outputs",
    caption: "What most programs count",
    items: [
      "Number of murals",
      "Number of artists",
      "Dollars invested",
      "Square footage painted",
    ],
  },
  relationships: {
    title: "Measuring relationships",
    caption: "How we understand community health",
    items: [
      "Returning youth participants",
      "Youth who later become mentors",
      "Returning artists",
      "New artist collaborations",
      "Volunteer participation",
      "Community partnerships",
      "Community events",
      "Story engagement",
      "Walking tour participation",
      "Neighborhood participation",
    ],
  },
  note: "These metrics are not intended as surveillance or performance measures. They exist to help understand the health and growth of Alameda's creative community over time.",
}

/* ------------------------- Digital Companion -------------------------- */
export const companion = {
  heading: "Every mural becomes a doorway to its story.",
  futureLabel: "Proposed as a future enhancement following a successful pilot",
  lead: "Each utility box can include a small interpretive plaque with a discreet QR code. It should never feel like advertising. Instead, it functions as a doorway into the community story behind the artwork.",
  image: "/images/qr-plaque.png",
  imageAlt:
    "A small brushed-metal interpretive plaque with a discreet QR code mounted beside a painted utility box",
  experienceIntro:
    "Scanning opens a dedicated page for that specific artwork, which may include:",
  experienceItems: [
    "Artist & youth participant profiles",
    "Artist statement",
    "Why this mural was created",
    "Neighborhood story",
    "Sketches & concept drawings",
    "Photos of the creative process",
    "Time-lapse video",
    "Community partners & sponsors",
    "Volunteer recognition",
    "Nearby murals & walking tour",
    "Ways to participate in future projects",
  ],
  archive: {
    title: "A living archive",
    body: "Imagine someone scanning a mural ten years after it was completed. They can still discover who created it, why it was painted, what inspired the design, what participants learned, and how the neighborhood contributed. The website becomes a living archive of Alameda's creative community.",
  },
  sampleCta: "Preview a sample artwork page",
  sampleSlug: "tide-and-time",
}

/* --------------------- Community Network Dashboard -------------------- */
export const dashboard = {
  heading: "A community dashboard for the Arts Commission.",
  futureLabel: "A future phase as the initiative grows",
  lead: "As the initiative grows, the platform can evolve into an optimistic, community-focused dashboard — not an analytical or corporate one. Its purpose is to help the Commission understand how public art is strengthening community connections.",
  disclaimer: "Illustrative figures shown for demonstration only.",
  stats: [
    { label: "Participating artists", value: "24" },
    { label: "Youth participants", value: "38" },
    { label: "Completed murals", value: "17" },
    { label: "Returning mentors", value: "9" },
    { label: "Community partners", value: "12" },
    { label: "Community events", value: "6" },
  ],
  visualizations: [
    "Geographic distribution of artwork",
    "New partnerships formed",
    "Community organizations involved",
    "Returning mentors over time",
    "Sponsor participation",
    "Public engagement",
  ],
}

/* --------------------------- Pilot Program ---------------------------- */
export const pilot = {
  heading: "A realistic first-phase pilot.",
  disclaimer:
    "These values are preliminary and subject to collaboration with the Arts Commission, city staff, utility owners, artists, schools, and community partners.",
  assumptions: [
    { label: "Utility boxes", value: "8–10" },
    { label: "Experienced local artists", value: "6–8" },
    { label: "Youth participants", value: "8–16" },
    { label: "Structure", value: "Artist-and-youth teams or small groups" },
    { label: "Area", value: "One neighborhood or defined area" },
    { label: "Program cycle", value: "~3–4 months" },
    { label: "Closing event", value: "Public unveiling or community art walk" },
  ],
}

/* ----------------------------- Timeline ------------------------------- */
export type TimelinePhase = {
  number: string
  title: string
  duration: string
}

export const timeline: TimelinePhase[] = [
  { number: "1", title: "City and partner alignment", duration: "Early phase" },
  { number: "2", title: "Site identification and permissions", duration: "Early phase" },
  { number: "3", title: "Artist and youth recruitment", duration: "Ramp-up" },
  { number: "4", title: "Pairing and orientation", duration: "Ramp-up" },
  { number: "5", title: "Community discovery and concept development", duration: "Mid phase" },
  { number: "6", title: "Design review and approval", duration: "Mid phase" },
  { number: "7", title: "Surface preparation and painting", duration: "Production" },
  { number: "8", title: "Community unveiling", duration: "Closing" },
  { number: "9", title: "Evaluation and recommendations", duration: "Wrap-up" },
]

export const timelineNote =
  "Durations are approximate. Exact calendar dates will be set with the city and partners."

/* --------------------- Inspiration & Precedents ----------------------- */
export type Precedent = {
  city: string
  programName: string
  image: string
  imageAlt: string
  goal: string
  scale: string
  lesson: string
  sourceLabel: string
  sourceUrl: string
}

export const precedentsIntro =
  "The model is proven. The intergenerational experience is what makes this initiative distinct."

export const precedents: Precedent[] = [
  {
    city: "City / Region",
    programName: "Utility Box Art Program",
    image: "/images/precedent-1.png",
    imageAlt:
      "A painted utility box on a city sidewalk with pedestrians walking past",
    goal: "Beautify streetscapes and showcase local artists on everyday infrastructure.",
    scale: "Editable: number of boxes or artists",
    lesson: "What Alameda can learn: clear artist agreements and maintenance planning.",
    sourceLabel: "Add source link",
    sourceUrl: "#",
  },
  {
    city: "City / Region",
    programName: "Community Mural Initiative",
    image: "/images/precedent-2.png",
    imageAlt: "A colorful community mural being painted by several people",
    goal: "Engage residents in creating public artwork that reflects local identity.",
    scale: "Editable: number of boxes or artists",
    lesson: "What Alameda can learn: neighborhood input strengthens community buy-in.",
    sourceLabel: "Add source link",
    sourceUrl: "#",
  },
  {
    city: "City / Region",
    programName: "Youth + Artist Public Art",
    image: "/images/precedent-3.png",
    imageAlt: "A young person and an adult artist painting together outdoors",
    goal: "Pair emerging and established artists to mentor through public projects.",
    scale: "Editable: number of boxes or artists",
    lesson: "What Alameda can learn: mentorship structure keeps youth engaged to completion.",
    sourceLabel: "Add source link",
    sourceUrl: "#",
  },
]

/* ----------------------- Partners & Sponsors -------------------------- */
export const partnershipsLabel = "Potential Community Partners"
export const partnershipsNote =
  "These categories are potential collaborators. Participation has not yet been confirmed."

export const partners = [
  "Alameda Arts Commission",
  "City departments and utility owners",
  "Alameda Unified School District",
  "Local middle and high schools",
  "Youth-serving organizations",
  "Local arts organizations",
  "Experienced and retired artists",
  "Neighborhood associations",
  "Local businesses",
  "Community foundations",
  "Volunteers and families",
]

export const sponsors = {
  heading: "Sponsors as community partners",
  body: "Sponsors are presented as community partners rather than advertisers. Each artwork page may acknowledge the organizations that helped make a project possible — without commercial branding or advertising language.",
  example: {
    prefix: "Supported by",
    name: "Local Business Name",
    line: "Helping create opportunities for community art in Alameda.",
  },
  optional: [
    "Company description",
    "Website",
    "Community involvement",
    "Additional sponsorship opportunities",
  ],
}

/* -------------------- Alignment with Commission ----------------------- */
export const alignment = {
  heading: "Built around the Arts Commission's priorities.",
  lead: "Every component is designed to advance the Commission's goals — not as a checklist, but woven throughout the program.",
  items: [
    {
      priority: "Professional connections among artists",
      how: "Pairing and mentor networks create lasting relationships between established and emerging artists.",
    },
    {
      priority: "Building local artist capacity",
      how: "Community Art Mentors and free workshops teach durable skills that stay in Alameda.",
    },
    {
      priority: "Expanding free community programming",
      how: "Open workshops and public celebrations are free and welcome to all residents.",
    },
    {
      priority: "Supporting future public art sites",
      how: "Documented knowledge and a scalable framework prepare the city for future installations.",
    },
    {
      priority: "Community participation",
      how: "Neighborhood discovery, volunteers, and families are built into every project.",
    },
    {
      priority: "Accessible public art",
      how: "Artwork lives on everyday streets, with a digital companion that opens each story to everyone.",
    },
    {
      priority: "Cultural equity and inclusion",
      how: "Recruitment reaches intentionally across neighborhoods, generations, and backgrounds.",
    },
  ],
}

/* --------------------------- Long-Term Vision ------------------------- */
export const vision = {
  heading: "Utility boxes are just the beginning.",
  lead: "The same participation model could eventually support many forms of public art. The platform is designed to grow without a major redesign — an evolving model for community participation, not a one-time mural project.",
  forms: [
    "Murals",
    "Sculptures",
    "Park installations",
    "Mosaic projects",
    "Temporary exhibitions",
    "Community gardens",
    "School collaborations",
    "Public performances",
    "Future public art initiatives",
  ],
  emotionalGoal: {
    not: "\u201cThis is a proposal to paint utility boxes.\u201d",
    but: "\u201cThis is a new way for Alameda to build community through public art.\u201d",
  },
}

/* ------------------------- Approval & Next Steps ---------------------- */
export const approval = {
  heading: "We are seeking Arts Commission support to explore and develop a pilot.",
  lead: "This proposal does not assume the logistics are resolved. We are asking for partnership and guidance on:",
  guidance: [
    "Program feasibility",
    "Utility box ownership and permissions",
    "Site selection",
    "Public-art review requirements",
    "Youth participation and safety",
    "Artist selection",
    "Funding opportunities",
    "Maintenance and anti-graffiti considerations",
    "Potential city and community partners",
  ],
  callToAction:
    "Help us develop a pilot that connects generations and brings more community-created art into Alameda's public spaces.",
}

/* ------------------------------ Imagery ------------------------------- */
export const heroImage = {
  src: "/images/hero-collaboration.png",
  alt: "An experienced artist and a young person painting a mural on a utility box together on a neighborhood street",
}

/* --------------------- Sample Artwork Story Page ---------------------- */
export type ProcessPhoto = { src: string; alt: string; caption: string }

export const artworkSample = {
  slug: "tide-and-time",
  demoNote:
    "Sample artwork page — placeholder content shown to demonstrate the future QR companion experience.",
  title: "Tide & Time",
  featuredImage: "/images/community-unveiling.png",
  featuredAlt:
    "A community gathering celebrating a freshly painted utility box mural",
  location: "Willow Street & Central Avenue",
  neighborhood: "West Alameda",
  year: "Pilot cohort",
  statement:
    "\u201cWe wanted the box to feel like the shoreline at the end of our street — the tide coming in and out, and the people who keep coming back to it. Working across generations, we found we were painting the same memories from different decades.\u201d",
  why: "The team chose tidal patterns and estuary birds to celebrate West Alameda's relationship with the water, and to give a familiar corner a landmark that neighbors could recognize and gather around.",
  neighborhoodStory:
    "Residents shared stories of fishing off the estuary, walking to school along Willow, and watching the neighborhood change over the years. Those conversations shaped the colors, the birds, and the small hidden details tucked into the design.",
  artist: {
    name: "Lead Artist Name",
    role: "Experienced local artist",
    bio: "A longtime Alameda muralist who mentors emerging artists and has contributed to public art across the East Bay.",
  },
  youth: {
    name: "Youth Participant Name",
    role: "Youth participant, age 16",
    bio: "A high school student and first-time public artist who led the color palette and painted the estuary birds.",
  },
  process: [
    {
      src: "/images/hands-painting.png",
      alt: "Two pairs of hands sketching a design together",
      caption: "Concept sketching — the team develops a shared direction.",
    },
    {
      src: "/images/precedent-3.png",
      alt: "An artist and a young person painting outdoors",
      caption: "Mentorship in action during the first paint session.",
    },
    {
      src: "/images/precedent-2.png",
      alt: "Several people painting a colorful mural",
      caption: "Neighbors and volunteers join a community paint day.",
    },
    {
      src: "/images/precedent-1.png",
      alt: "A finished painted utility box on a sidewalk",
      caption: "The completed box in its new neighborhood home.",
    },
  ] as ProcessPhoto[],
  partners: ["West Alameda Neighborhood Association", "Alameda Unified School District"],
  sponsor: {
    prefix: "Supported by",
    name: "Local Business Name",
    line: "Helping create opportunities for community art in Alameda.",
  },
  volunteers: ["12 community volunteers", "6 participating families"],
  nearby: [
    { title: "Estuary Light", location: "Clement Ave & Grand St" },
    { title: "Morning Ferry", location: "Park St & Lincoln Ave" },
    { title: "The Long Meadow", location: "Shoreline Dr & Broadway" },
  ],
}
