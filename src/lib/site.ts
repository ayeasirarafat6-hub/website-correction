import hvacAsset from "@/assets/service-hvac.webp.asset.json";
const hvac = hvacAsset.url;
import electricalAsset from "@/assets/service-electrical.webp.asset.json";
const electrical = electricalAsset.url;
import plumbingAsset from "@/assets/service-plumbing.webp.asset.json";
const plumbing = plumbingAsset.url;
import fireAsset from "@/assets/service-fire.webp.asset.json";
const fire = fireAsset.url;
import elvAsset from "@/assets/service-elv.webp.asset.json";
const elv = elvAsset.url;
import interiorSiteAsset from "@/assets/project-yaba-arzaz-site.webp.asset.json";
const interior = interiorSiteAsset.url;

// Official QMEP public company contact details.
export const company = {
  name: "QMEP Electromechanical and Interior Works LLC",
  legalName: "QMEP Electromechanical Works LLC",
  short: "QMEP",
  phone: "+971 4 229 7339",
  phoneHref: "tel:+97142297339",
  mobile: "+971 58 5933214",
  mobileHref: "tel:+971585933214",
  whatsappHref: "https://wa.me/971585933214",
  email: "info@qmep.ae",
  address: "Hor Al Anz, Deira, Dubai, UAE",
  hours: "Mon – Sat, 8:00 AM – 6:00 PM",
  established: "2007",
};

export const engineeringCapabilities = [
  {
    title: "UAE Authority Approvals & Code Compliance",
    text: "Full alignment with DEWA, Dubai Civil Defence (DCD), Dubai Municipality and international ASHRAE, NFPA, BS & IEC standards.",
  },
  {
    title: "BIM Coordination & Shop Drawing Delivery",
    text: "Clash-free 3D MEP modelling, load calculations, material submittals and coordinated engineering documentation prior to site mobilization.",
  },
  {
    title: "QA/QC Inspections & TAB Commissioning",
    text: "Stage-by-stage quality inspections, pressure & insulation testing, Testing, Adjusting & Balancing (TAB) and documented handovers.",
  },
  {
    title: "Zero-Harm HSE Site Management",
    text: "Dedicated HSE supervision, method statements, risk assessments and daily toolbox talks safeguarding people and property.",
  },
] as const;

export type Service = {
  slug: string;
  title: string;
  icon: string;
  image: string;
  summary: string;
  items: string[];
  cta: string;
};

export const services: Service[] = [
  {
    slug: "mechanical",
    title: "HVAC & Mechanical Systems",
    icon: "fa-snowflake",
    image: hvac,
    summary: "Chilled water, VRF/VRV, ventilation, smoke management and TAB commissioning engineered for UAE climates.",
    items: [
      "MEP Design, 3D Modelling & BIM Coordination",
      "HVAC & Chilled Water Systems",
      "Ventilation & Air Distribution Networks",
      "Smoke Extraction & Stairwell Pressurisation",
      "Hot Water & Boiler Systems",
      "Testing, Adjusting & Commissioning (TAB)",
    ],
    cta: "Enquire About HVAC & Mechanical",
  },
  {
    slug: "electrical",
    title: "Electrical Systems",
    icon: "fa-bolt",
    image: electrical,
    summary: "DEWA-compliant power distribution, switchgear, lighting, central battery systems, earthing and lightning protection.",
    items: [
      "Power Distribution & Electrical Panels",
      "Lighting & Emergency Lighting Systems",
      "Central Battery Systems (CBS)",
      "Small Power & Cable Containment",
      "Earthing & Lightning Protection",
      "Authority Approvals, Testing & Commissioning",
    ],
    cta: "Enquire About Electrical Systems",
  },
  {
    slug: "plumbing",
    title: "Plumbing & Drainage Systems",
    icon: "fa-faucet",
    image: plumbing,
    summary: "Domestic water supply, booster pump sets, hot water systems, sanitary plumbing and stormwater drainage networks.",
    items: [
      "Domestic Water Supply Systems",
      "Sanitary Plumbing & Installations",
      "Soil & Waste Drainage Systems",
      "Stormwater Drainage Networks",
      "Water Storage & Pumping Systems",
      "Hot Water Generation & Boiler Systems",
    ],
    cta: "Enquire About Plumbing & Drainage",
  },
  {
    slug: "fire-protection",
    title: "Fire & Life Safety Systems",
    icon: "fa-fire-extinguisher",
    image: fire,
    summary: "Civil Defence compliant fire detection, addressable alarms, emergency lighting, sprinklers and firefighting systems.",
    items: [
      "Addressable & Conventional Fire Alarm Systems",
      "Smoke & Heat Detectors, Call Points & Panels",
      "Emergency Lighting & Exit Signage",
      "Fire Pumps, Sprinklers & Wet Risers",
      "Hose Reels, Landing Valves & Hydrants",
      "Fire Extinguishers & Authority Clearances",
    ],
    cta: "Enquire About Fire & Life Safety",
  },
  {
    slug: "elv",
    title: "ELV, Security & Smart Building",
    icon: "fa-network-wired",
    image: elv,
    summary: "Integrated Building Management Systems (BMS), CCTV, access control, intercom and structured network infrastructure.",
    items: [
      "IP-Based CCTV Surveillance Systems",
      "Electronic & Biometric Access Control",
      "Building Management Systems (BMS)",
      "Audio & Video Intercom Systems",
      "Gate Barrier & Vehicle Access Control",
      "Wi-Fi & Wireless Network Infrastructure",
    ],
    cta: "Enquire About ELV & Smart Systems",
  },
  {
    slug: "interior",
    title: "Interior Design & Fit-Out",
    icon: "fa-paint-roller",
    image: interior,
    summary: "Turnkey commercial and hospitality fit-outs seamlessly coordinated with MEP engineering and authority approvals.",
    items: [
      "Concept, Space Planning, 3D & BIM Modelling",
      "Civil & Architectural Fit-Out Works",
      "Gypsum Partitions & Decorative Ceilings",
      "Marble, Stone, Tile, Vinyl & Timber Flooring",
      "Wall Finishes, Panelling, Cladding & Painting",
      "Bespoke Joinery & Hospitality / Commercial Fit-Out",
    ],
    cta: "Enquire About Interior Fit-Out",
  },
];

export const whyUs = [
  { icon: "fa-award", title: "Quality Excellence", text: "Structured QA/QC inspections, factory-grade workmanship and full compliance with UAE engineering codes at every stage." },
  { icon: "fa-hard-hat", title: "Zero-Harm Safety Culture", text: "Strict HSE supervision, proactive risk assessments and certified safety protocols protecting people and sites." },
  { icon: "fa-stopwatch", title: "Speed & Precision", text: "Disciplined BIM planning and coordinated site mobilization to meet demanding schedules without compromising quality." },
  { icon: "fa-history", title: "Nearly 20 Years in UAE", text: "Established in 2007 in Dubai, delivering turnkey electromechanical engineering, commissioning and AMC support." },
  { icon: "fa-drafting-compass", title: "Technical Excellence", text: "Experienced MEP engineers, 3D/BIM coordination, skilled technicians and modern commissioning standards." },
  { icon: "fa-handshake", title: "Client Accountability", text: "Transparent project reporting, smooth authority approvals and responsive DLP, O&M and 24/7 AMC care." },
  { icon: "fa-chart-line", title: "Continuous Improvement", text: "Ongoing audits, technical training and energy-efficient engineering driving measurable performance." },
];

export const processSteps = [
  { title: "Design, BIM & Approvals", text: "Concept design, detailed engineering, 3D modelling, BIM coordination and securing authority design approvals." },
  { title: "Procurement & Supply", text: "Sourcing, technical evaluation, procurement and supply of approved MEP equipment, materials and accessories." },
  { title: "Installation & Fit-Out", text: "Coordinated execution of MEP, fire & life safety, ELV and interior fit-out works under strict QA/QC and HSE controls." },
  { title: "Testing, TAB & Handover", text: "Testing, adjusting and balancing, snagging, defect rectification, authority inspections and final project handover." },
  { title: "DLP, O&M & AMC Support", text: "Defects Liability Period support, preventive and corrective O&M, and tailored Annual Maintenance Contracts." },
];

export const faqs = [
  { q: "What services does QMEP provide?", a: "QMEP Electromechanical and Interior Works LLC delivers turnkey MEP services (HVAC, electrical, plumbing, drainage, smoke management, hot water & boilers), Fire & Life Safety systems, ELV, Security & BMS systems, Interior Design & Fit-Out works, plus DLP, O&M and Annual Maintenance Contracts (AMC)." },
  { q: "When was QMEP established and where do you operate?", a: "QMEP was established in 2007 in Dubai, UAE, bringing nearly 20 years of electromechanical engineering, testing, commissioning and maintenance expertise across Dubai and the wider Emirates." },
  { q: "Which project sectors do you serve?", a: "We deliver MEP and interior fit-out solutions across healthcare, cultural heritage, residential developments, commercial and retail spaces, hospitality and restaurants, and industrial developments across the UAE." },
  { q: "Does QMEP cover the full project lifecycle?", a: "Yes. We cover concept design, 3D/BIM coordination and authority approvals through procurement, installation, testing, adjusting and commissioning (TAB), snagging, authority inspections, handover, DLP, O&M and AMC." },
  { q: "How do you manage Quality, HSE and Sustainability?", a: "QMEP operates under formal Quality, HSE and Sustainability Policies led by management, with dedicated QA/QC Engineers and HSE Officers ensuring UAE regulatory compliance, defect prevention, zero-harm workplaces and sustainable construction practices." },
  { q: "Which areas of the UAE do you operate in?", a: "Headquartered in Deira, Dubai, we execute electromechanical engineering, interior fit-out and maintenance projects across Dubai, Abu Dhabi and the wider UAE." },
  { q: "How can I request a quotation or pre-qualification proposal?", a: "Submit your project requirements via our website quotation form, email info@qmep.ae, call our Dubai office on +971 4 229 7339, or reach us on WhatsApp at +971 58 5933214." },
];
