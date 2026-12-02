import dubaiHospitalAsset from "@/assets/project-dubai-hospital.webp.asset.json";
import heritageVillageAsset from "@/assets/project-heritage-village.webp.asset.json";
import alLehbabVillasAsset from "@/assets/project-al-lehbab-villas.webp.asset.json";
import alWarqaG9Asset from "@/assets/project-al-warqa-g9.webp.asset.json";
import sushiWamaAsset from "@/assets/project-sushiwama.webp.asset.json";
import yabaEntranceAsset from "@/assets/project-yaba-arzaz-entrance.webp.asset.json";
import yabaSiteAsset from "@/assets/project-yaba-arzaz-site.webp.asset.json";

export type ProjectCategory = "All" | "Healthcare & Cultural" | "Residential" | "Hospitality & Fit-Out";

export type PortfolioProject = {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  sector: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  icon: string;
  image: string;
  galleryImage?: string;
  overview: string;
  scope: string[];
};

export const projectFilters: readonly ProjectCategory[] = [
  "All",
  "Healthcare & Cultural",
  "Residential",
  "Hospitality & Fit-Out",
] as const;

// Concise sector & MEP capability overview (without client or contractor disclosures).
export const selectedProjects: PortfolioProject[] = [
  {
    id: "oncology-center-dubai-hospital",
    code: "01",
    title: "Specialized Healthcare Facility MEP",
    shortTitle: "Healthcare Facility MEP",
    sector: "Healthcare",
    category: "Healthcare & Cultural",
    location: "Dubai, UAE",
    icon: "fa-hospital",
    image: dubaiHospitalAsset.url,
    overview:
      "Coordinated electromechanical installations engineered to meet clinical ventilation, power reliability and life-safety requirements.",
    scope: [
      "HVAC & Ventilation",
      "Electrical & CBS",
      "Plumbing & Drainage",
      "Firefighting & Alarm",
    ],
  },
  {
    id: "dubai-heritage-village-al-shindagha",
    code: "02",
    title: "Cultural & Heritage District Renovation",
    shortTitle: "Cultural Heritage District",
    sector: "Cultural Heritage & Renovation",
    category: "Healthcare & Cultural",
    location: "Al Shindagha, Dubai, UAE",
    icon: "fa-landmark",
    image: heritageVillageAsset.url,
    overview:
      "Concealed building services and sensitive MEP modernization preserving historic architectural character.",
    scope: [
      "Concealed HVAC",
      "Power & Lighting",
      "Plumbing & Drainage",
      "Fire & Life Safety",
    ],
  },
  {
    id: "15-villas-al-lehbab-dubai",
    code: "03",
    title: "Residential Villa Development",
    shortTitle: "Residential Villas – Al Lehbab",
    sector: "Residential Development",
    category: "Residential",
    location: "Al Lehbab, Dubai, UAE",
    icon: "fa-home",
    image: alLehbabVillasAsset.url,
    overview:
      "Complete residential MEP infrastructure designed for long-term occupant comfort, energy efficiency and safety.",
    scope: [
      "HVAC & Ventilation",
      "Electrical & Lighting",
      "Water Supply & Drainage",
      "Fire Safety & ELV",
    ],
  },
  {
    id: "g9-residential-building-al-warqa",
    code: "04",
    title: "Multi-Storey Residential Building",
    shortTitle: "G+9 Residential Building",
    sector: "Residential Development",
    category: "Residential",
    location: "Al Warqa, Dubai, UAE",
    icon: "fa-building",
    image: alWarqaG9Asset.url,
    overview:
      "Full multi-storey MEP execution, vertical riser coordination and authority testing & commissioning.",
    scope: [
      "Complete MEP Package",
      "HVAC & Risers",
      "Power Distribution",
      "Testing & Commissioning",
    ],
  },
  {
    id: "sushiwama-restaurant-yas-mall",
    code: "05",
    title: "Contemporary F&B Fit-Out",
    shortTitle: "F&B Fit-Out – Abu Dhabi",
    sector: "Hospitality & Fit-Out",
    category: "Hospitality & Fit-Out",
    location: "Abu Dhabi, UAE",
    icon: "fa-utensils",
    image: sushiWamaAsset.url,
    overview:
      "Integrated hospitality MEP and interior fit-out combining architectural finishes with full kitchen and dining services.",
    scope: [
      "Kitchen & Dining MEP",
      "HVAC & Ventilation",
      "Lighting Integration",
      "Authority Handover",
    ],
  },
  {
    id: "yaba-arzaz-restaurant-awqaff-mall",
    code: "06",
    title: "Hospitality Design & Build MEP",
    shortTitle: "Hospitality Fit-Out – Dubai",
    sector: "Hospitality & Fit-Out",
    category: "Hospitality & Fit-Out",
    location: "Dubai, UAE",
    icon: "fa-store",
    image: yabaEntranceAsset.url,
    galleryImage: yabaSiteAsset.url,
    overview:
      "BIM-coordinated design-and-build electromechanical and interior delivery with full TAB commissioning.",
    scope: [
      "BIM Coordination",
      "Full MEP Systems",
      "TAB Commissioning",
      "Authority Approvals",
    ],
  },
];