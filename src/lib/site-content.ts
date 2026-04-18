export type NavItem = {
  label: string;
  href: string;
};

export type Program = {
  title: string;
  description: string;
};

export type Metric = {
  label: string;
  value: string;
  note: string;
};

export const org = {
  name: "Hidden Souls",
  email: "info@hiddensouls.org",
  phone: "+250-78 822 3345",
  website: "https://www.hiddensouls.org",
  founded: "2022",
  ceo: "Angel Mutesi",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Impact", href: "/impact" },
  { label: "Concept Paper", href: "/concept-paper" },
  { label: "Contact", href: "/contact" },
];

export const heroStory = {
  eyebrow: "Dignity For Rwanda's Elders",
  title: "Aging Should Never Mean Being Abandoned",
  narrative:
    "We met her sitting quietly outside a small home, her hands resting on her knees, her eyes carrying stories no one had asked to hear in years. She is over 70, she lives alone, she has no income, and still she wakes up every day and keeps going.",
  mission:
    "At Hidden Souls, we visit, listen, and support vulnerable older persons through health insurance, food, hygiene support, psychosocial care, and long-term case management.",
};

export const missionVision = {
  mission:
    "Empower elderly communities in Rwanda to achieve optimal aging through positive social and health behavior changes, reduced poverty, and inclusion.",
  vision:
    "A society where every older person receives the support needed to live with dignity, safety, and belonging.",
};

export const values = [
  "Result-Oriented",
  "Excellence",
  "Inclusive",
  "Integrity",
  "Partnerships",
];

export const focusAreas: Program[] = [
  {
    title: "Social Support",
    description:
      "Personal care and home assistance including cooking, cleaning, and daily living support.",
  },
  {
    title: "Health And Wellbeing",
    description:
      "Mutuelle de Sante enrollment, rehabilitation, health education, and nutrition guidance.",
  },
  {
    title: "Physical Activity",
    description:
      "Age-appropriate movement plans to maintain independence and prevent chronic decline.",
  },
  {
    title: "Positive Behavior Change",
    description:
      "Community campaigns and intergenerational engagement to challenge ageism.",
  },
  {
    title: "Mental Health Promotion",
    description:
      "Screening, referral pathways, counseling linkage, and mind-stimulating social activities.",
  },
  {
    title: "Advocacy And Mobilization",
    description:
      "Partnership with local authorities, private sector, and civil society for elderly rights.",
  },
];

export const keyMetrics: Metric[] = [
  {
    value: "1,000+",
    label: "Hospitalized vulnerable people reached",
    note: "Christmas sharing and companionship initiatives (2022-2023).",
  },
  {
    value: "200",
    label: "Elders supported with health insurance",
    note: "Access to essential healthcare through public health coverage.",
  },
  {
    value: "60",
    label: "Elders received hygiene materials",
    note: "Clothing, toiletries, and sanitation support for daily dignity.",
  },
  {
    value: "1,000",
    label: "Elders supported with fortified meals",
    note: "Nutrition assistance in collaboration with partner organizations.",
  },
];

export const statsContext: Metric[] = [
  {
    value: "862,929",
    label: "People aged 60+ in Rwanda",
    note: "Equivalent to 6.5% of the resident population.",
  },
  {
    value: "82.1%",
    label: "Elders living in rural areas",
    note: "Most older persons reside where services are harder to access.",
  },
  {
    value: "12.6%",
    label: "Disability prevalence among elders",
    note: "Higher than the national disability prevalence among ages 5+.",
  },
];

export const plannedBudget = [
  {
    line: "Christmas sharing + psychosocial support for 1,237 elders",
    rwf: "5,957,500",
    usd: "4,392.69",
    timeline: "December 2024",
  },
  {
    line: "Health insurance support for 300 elders",
    rwf: "900,000",
    usd: "663.60",
    timeline: "November 2024",
  },
  {
    line: "Beds, mattresses, and bedsheets for 100 elders",
    rwf: "5,300,000",
    usd: "3,907.89",
    timeline: "January 2025",
  },
  {
    line: "Behavior change campaigns + TV shows + operations",
    rwf: "5,537,900",
    usd: "4,080.80",
    timeline: "Jan-Feb 2025",
  },
];

export const grandTotal = {
  rwf: "10,837,900",
  usd: "7,991.19",
};
