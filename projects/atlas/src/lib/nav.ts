export type NavLink = { label: string; href: string };
export type NavGroup = { title: string; links: NavLink[] };
export type NavItem = { label: string; short: string; href: string; groups: NavGroup[]; cta?: boolean };

export const solutionLinks: NavLink[] = [
  { label: "Mobility Twin", href: "/platform/mobility" },
  { label: "Urban Data Hub", href: "/platform/data-hub" },
  { label: "Operations", href: "/platform/operations" },
  { label: "Energy", href: "/platform/energy" },
];

export const policyLinks: NavLink[] = [
  { label: "Terms of Use", href: "/policy/terms" },
  { label: "Privacy Policy", href: "/policy/privacy" },
  { label: "Email Collection Policy", href: "/policy/email" },
];

export const nav: NavItem[] = [
  {
    label: "Atlas Platform",
    short: "Platform",
    href: "/platform",
    groups: [
      {
        title: "Overview",
        links: [
          { label: "Overview", href: "/platform" },
          { label: "Case Studies", href: "/cases" },
        ],
      },
      { title: "Solutions", links: solutionLinks },
    ],
  },
  {
    label: "Atlas Studio",
    short: "Studio",
    href: "/studio",
    groups: [
      {
        title: "Overview",
        links: [
          { label: "Overview", href: "/studio" },
          { label: "Case Studies", href: "/studio/projects" },
        ],
      },
    ],
  },
  {
    label: "Company",
    short: "Company",
    href: "/company",
    groups: [
      {
        title: "Company",
        links: [
          { label: "Company", href: "/company" },
          { label: "History", href: "/company/history" },
          { label: "Technology · Patents", href: "/company/technology" },
          { label: "News · Media", href: "/company/news" },
        ],
      },
    ],
  },
  { label: "Contact", short: "Contact", href: "/contact", groups: [] },
  {
    label: "Smart City Challenge 2027",
    short: "City Challenge 2027",
    href: "/funding",
    groups: [],
    cta: true,
  },
];

export const company = {
  name: "Atlas Urban Systems, Inc.",
  ceo: "Maya Okafor",
  tel: "+1 (555) 014-2200",
  telHref: "tel:+15550142200",
  email: "hello@atlas-urban.example",
  hq: "Pier 9, 200 Harbor Way, Northbay",
  lab: "41 Foundry Lane, Calder",
};
