export type Division = "mobility" | "twin" | "studio";

export type Project = {
  year?: string;
  client: string;
  title: string;
  division: Division;
  tags: string[];
  href?: string;
};

export const divisionLabels: Record<Division, string> = {
  mobility: "Mobility · AI",
  twin: "City Twin",
  studio: "Atlas Studio",
};

export const platformProjects: Project[] = [
  {
    year: "2026",
    client: "Northbay Harbor Authority",
    title: "Flood resilience twin for the Northbay waterfront",
    division: "twin",
    tags: ["Resilience", "Tide & rainfall feeds", "OGC 3D Tiles", "Forecasting", "Real-time sync"],
  },
  {
    year: "2025",
    client: "Meridian Transit",
    title: "Bus priority vision · lane enforcement analytics",
    division: "mobility",
    tags: ["Vision AI", "Bus lanes", "Edge", "Labeling", "Dashboard"],
  },
  {
    year: "2025",
    client: "Calder Museum of the City",
    title: "Museum and archive twin",
    division: "twin",
    tags: ["City twin", "Culture"],
  },
  {
    year: "2024",
    client: "City of Port Calder",
    title: "Adaptive signal twin for 140 intersections",
    division: "mobility",
    tags: ["Signals", "AI 3D modeling", "NTCIP", "Cameras", "Control room"],
  },
  {
    year: "2023",
    client: "Dept. of Urban Innovation",
    title: "Research grant — generative 3D city scenes from plain-language prompts",
    division: "twin",
    tags: ["Research", "Generative 3D"],
  },
  {
    year: "2022",
    client: "National Mapping Agency",
    title: "Selected as an approved open-data supplier",
    division: "mobility",
    tags: ["Approved supplier"],
  },
  {
    year: "2021",
    client: "Town of Westbrook",
    title: "Rural on-demand transit planner for a 12,000-resident town",
    division: "mobility",
    tags: ["Transit"],
  },
  {
    year: "2020",
    client: "Silverpine National Park",
    title: "Visitor-flow twin and XR trail guide",
    division: "twin",
    tags: ["XR", "3D terrain"],
  },
  {
    client: "Lakeside Institute",
    title: "Campus pedestrian safety model",
    division: "mobility",
    tags: ["Vision AI", "Pedestrian detection", "Near-miss analytics"],
  },
  {
    client: "Riverside Development Authority",
    title: "Generated 3D twin of a 40-hectare redevelopment",
    division: "twin",
    tags: ["Generated twin", "Prompt-to-3D", "Planning table"],
  },
];

export const studioProjects: Project[] = [
  {
    year: "2026",
    client: "Atlas",
    title: "“Ask the City”, a conversational guide to the public twin",
    division: "studio",
    tags: ["Conversational AI", "Public twin"],
  },
  {
    year: "2025",
    client: "City of Port Calder",
    title: "XR consultation for the Harbor Line tram",
    division: "studio",
    tags: ["Consultation", "Transit"],
  },
  {
    year: "2025",
    client: "Northbay Fire Dept.",
    title: "VR evacuation drill for high-rise districts",
    division: "studio",
    tags: ["Preparedness", "VR"],
  },
  {
    year: "2025",
    client: "Calder Public Library",
    title: "Permanent “Future City” exhibition room",
    division: "studio",
    tags: ["Exhibition", "Accessible"],
  },
  {
    year: "2025",
    client: "Meridian School District",
    title: "Future City Lab curriculum rollout",
    division: "studio",
    tags: ["Schools", "Curriculum"],
  },
  {
    year: "2025",
    client: "Halden County",
    title: "Flood-risk awareness XR experience",
    division: "studio",
    tags: ["Resilience", "XR"],
  },
  {
    year: "2025",
    client: "Calder Museum of the City",
    title: "Walk-through of the 1890 harbor",
    division: "studio",
    tags: ["Heritage", "VR"],
  },
  {
    year: "2024",
    client: "Westbrook Youth Center",
    title: "Design-your-park workshop series",
    division: "studio",
    tags: ["Youth", "Parks"],
  },
  {
    year: "2024",
    client: "Lakelands Region",
    title: "Accessible XR sessions for senior residents",
    division: "studio",
    tags: ["Seniors", "Accessible"],
  },
  {
    year: "2024",
    client: "Calder Museum of the City",
    title: "Digital collection twin (Phase 1)",
    division: "studio",
    tags: ["Heritage", "Archive"],
  },
  {
    year: "2024",
    client: "Riverside Schools",
    title: "Virtual city-planning classroom",
    division: "studio",
    tags: ["Schools", "Virtual classroom"],
  },
  {
    year: "2024",
    client: "Meridian School District",
    title: "Online Future City Lab toolkit",
    division: "studio",
    tags: ["Online", "Teachers"],
  },
  {
    year: "2023",
    client: "Lakelands Senior Center",
    title: "Neighborhood memory map",
    division: "studio",
    tags: ["Seniors", "Oral history"],
  },
  {
    year: "2022",
    client: "City of Halden",
    title: "Transit ridership consultation in VR",
    division: "studio",
    tags: ["Transit", "Consultation"],
  },
  {
    year: "2022",
    client: "Lakelands Region",
    title: "Streetlight upgrade walk-throughs for 18 towns",
    division: "studio",
    tags: ["Energy", "Consultation"],
  },
  {
    year: "2021",
    client: "Calder Tech University",
    title: "Urban design studio partnership",
    division: "studio",
    tags: ["University", "Partnership"],
  },
  {
    year: "2021",
    client: "Riverside Schools",
    title: "First Future City Lab pilot",
    division: "studio",
    tags: ["Schools", "Pilot"],
  },
  {
    year: "2020",
    client: "Atlas",
    title: "Studio pop-up kit for town halls",
    division: "studio",
    tags: ["Pop-up", "Hardware"],
  },
  {
    year: "2020",
    client: "Harborline Telecom",
    title: "5G streaming for public XR sessions",
    division: "studio",
    tags: ["5G", "Streaming"],
  },
  {
    year: "2020",
    client: "120+ schools · 30+ pop-ups a year",
    title: "Future City Lab and public consultation program",
    division: "studio",
    tags: ["Schools", "Consultation"],
  },
  {
    year: "2019",
    client: "North Coast Region",
    title: "First public XR consultation on a coastal plan",
    division: "studio",
    tags: ["Consultation", "Coast"],
  },
];

export const sortByYear = (rows: Project[]) => [...rows].sort((a, b) => (b.year ?? "0").localeCompare(a.year ?? "0"));
