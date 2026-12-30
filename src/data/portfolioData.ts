export type ProjectCategory = 'mechanical' | 'ai' | 'software';
export type ProjectFilter = 'all' | ProjectCategory;

export type HeaderTone = 'yellowblock' | 'blueblock' | 'mintblock' | 'signal' | 'lilacblock' | 'paper';

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  headerLabel: string;
  headerTone: HeaderTone;
  markerShape: 'circle' | 'square';
  kicker: string;
  title: string;
  summary: string;
  footerLabel: string;
  imageUrl?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'cover-top' | 'contain';
  blueprintIcon?: 'carpenter' | 'memory' | 'shield';
  role: string;
  status: string;
  tools: string[];
  details: string[];
  externalUrl?: string;
  externalLabel?: string;
}

export interface EducationLevel {
  level: string;
  tag: string;
  isCurrent?: boolean;
  heading: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  tone: HeaderTone;
  organization: string;
  summary: string;
  focus: string[];
}

export interface ToolItem {
  name: string;
  iconName:
    | 'box'
    | 'layers'
    | 'settings'
    | 'drafting-compass'
    | 'cuboid'
    | 'activity'
    | 'hammer'
    | 'code-2'
    | 'table-2'
    | 'terminal'
    | 'file-code-2'
    | 'cpu'
    | 'radio'
    | 'git-branch';
  filterTarget: ProjectFilter;
  note: string;
}

export type CredentialGroup = 'training' | 'service';
export type CredentialFilter = 'all' | CredentialGroup;

export interface CertificationItem {
  id: string;
  group: CredentialGroup;
  institution: string;
  programme: string;
  category: string;
  date: string;
  tone: HeaderTone;
  description: string;
  certificateId?: string;
  imageUrl: string;
  imageAlt: string;
  secondaryImageUrl?: string;
  secondaryImageAlt?: string;
  secondaryLabel?: string;
}

export interface LeadershipItem {
  period: string;
  title: string;
  description: string;
  credentialId?: string;
}

export interface WorkshopInsetItem {
  id: string;
  src: string;
  alt: string;
  label: string;
}

export const PROFILE = {
  initials: 'IA',
  name: 'IFEOLUWA AKINPELU',
  subtitle: 'MECH. ENG // UNILORIN',
  location: 'ILORIN · NIGERIA',
  badge: 'INNOVATOR & BUILDER',
  email: 'akinpeluifeoluwaa@gmail.com',
  portraitUrl: '/assets/aistudio/1791794640547_e049b602.jpg',
  portraitAlt: 'Portrait of Ifeoluwa Akinpelu',
  socials: [
    { label: 'LINKEDIN ↗', href: 'https://www.linkedin.com/in/ifeoluwa-akinpelu/' },
    { label: 'GITHUB ↗', href: 'https://github.com/ifeabdulsamad' },
    { label: 'X ↗', href: 'https://x.com/ifeabdulsamad' },
  ],
};

export const WORKSHOP_INSETS: {
  topLeft: WorkshopInsetItem;
  bottomRight: WorkshopInsetItem;
} = {
  topLeft: {
    id: 'grinder',
    src: '/assets/aistudio/workshop-grinder.jpg',
    alt: 'Ifeoluwa Akinpelu cutting metal with an angle grinder in safety gear',
    label: 'WORKSHOP',
  },
  bottomRight: {
    id: 'lab',
    src: '/assets/aistudio/workshop-lab.jpg',
    alt: 'Engineering workshop practical at stainless steel workbench',
    label: 'LAB PRACTICAL',
  },
};

export const HERO_TAGS: { label: string; tone: HeaderTone }[] = [
  { label: 'MECHANICAL ENGINEERING', tone: 'yellowblock' },
  { label: 'CAD & PRODUCT DESIGN', tone: 'blueblock' },
  { label: 'APPLIED AI', tone: 'mintblock' },
];

export const HERO_STATS = [
  { label: 'CAD VOLUME', value: '200+ Parts', tone: 'paper' as HeaderTone },
  { label: 'ASSEMBLIES', value: '~5 SolidWorks', tone: 'paper' as HeaderTone },
  { label: 'SIWES 2027', value: 'June / July', tone: 'mintblock' as HeaderTone },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'electrical-enclosure-box',
    category: 'mechanical',
    headerLabel: 'CAD CONCEPT',
    headerTone: 'yellowblock',
    markerShape: 'circle',
    kicker: 'INDIVIDUAL · SOLIDWORKS',
    title: 'Electrical Enclosure Box',
    summary:
      'Sheet-metal enclosure concept with ventilation louvers, mounting holes, bends, and cable-entry ports. Proposed mild steel; not yet fabricated.',
    footerLabel: 'SolidWorks · Sheet Metal',
    imageUrl: '/assets/aistudio/Assem_Electrical-box__0db6c1eb.JPG',
    imageAlt: 'SolidWorks 3D CAD assembly of sheet-metal electrical enclosure box with open hinged door, louvers, and fan cutout',
    imageFit: 'contain',
    role: 'Individual CAD Designer',
    status: 'CAD Concept (Not yet fabricated)',
    tools: ['SolidWorks', 'Sheet Metal', 'CAD Concepting'],
    details: [
      'Designed ventilation louvers and a side fan cutout grille to support airflow inside the enclosure.',
      'Integrated a hinged front door, sheet-metal bends, and rear cable-entry port.',
      'Specified proposed mild steel material for future fabrication workflows.',
    ],
  },
  {
    id: 'ujoint-motor-assembly',
    category: 'mechanical',
    headerLabel: 'CAD PORTFOLIO',
    headerTone: 'blueblock',
    markerShape: 'square',
    kicker: 'INDIVIDUAL · 200+ PARTS',
    title: 'U-Joint & Motor Assembly',
    summary:
      'Over 200 mechanical components and ~5 multi-part assemblies in SolidWorks, including 2D manufacturing drawings and exploded views.',
    footerLabel: 'SolidWorks · 2D Drawings',
    imageUrl: '/assets/aistudio/Assem1_c4cc864a.PNG',
    imageAlt: 'SolidWorks 3D CAD assembly of universal joint and keyed shaft coupling',
    imageFit: 'contain',
    role: 'Individual Mechanical Modeler',
    status: 'Completed CAD Portfolio',
    tools: ['SolidWorks', 'Assemblies', '2D Drawings', 'Exploded Views'],
    details: [
      'Modeled over 200 mechanical parts across approximately 5 multi-part assemblies.',
      'Includes keyed shafts, coupling collars, yokes, and cross-pin mating geometry.',
      'Prepared 2D manufacturing drawings and exploded views derived directly from SolidWorks models.',
    ],
  },
  {
    id: 'machine-vice-assembly',
    category: 'mechanical',
    headerLabel: '2D → 3D CAD',
    headerTone: 'signal',
    markerShape: 'square',
    kicker: 'INDIVIDUAL · SOLIDWORKS',
    title: 'Machine Vice Assembly',
    summary:
      'Translated a 6-part 2D orthographic detail drawing (base, fixed & sliding jaws, block, end plate, and square-thread screw) into a mated 3D SolidWorks assembly.',
    footerLabel: 'SolidWorks · 2D-to-3D',
    imageUrl: '/assets/aistudio/machine-vice-cad.jpg',
    imageAlt: '2D orthographic detail drawing of a machine vice beside the completed 3D SolidWorks assembly on screen',
    imageFit: 'cover',
    role: 'Individual Mechanical Modeler',
    status: 'Completed 6-Part Assembly',
    tools: ['SolidWorks', '2D Blueprint Reading', 'Multi-Part Assembly', 'Thread & CSK Features'],
    details: [
      'Interpreted 2D orthographic detail views, section AA, and tolerance callouts (M8-6H tapped holes, Ø12 square thread, and countersunk holes).',
      'Modeled all 6 components individually: Base, Sliding Jaw, Fixed Jaw, Block, End Plate, and Screw.',
      'Assembled and mated the parts in SolidWorks (Assem2.SLDASM) with accurate jaw alignment and fastener seating.',
    ],
  },
  {
    id: 'swep-temperature-control',
    category: 'mechanical',
    headerLabel: 'PHYSICAL PROTOTYPE',
    headerTone: 'mintblock',
    markerShape: 'circle',
    kicker: 'TEAM · ENCLOSURE LEAD',
    title: 'SWEP Temperature Control',
    summary:
      'Designed and fabricated a custom wooden enclosure under budget constraints for a team-built temperature-responsive environmental prototype.',
    footerLabel: 'Wood Fabrication',
    imageUrl: '/assets/aistudio/swep-prototype.jpg',
    imageAlt: 'Team fabricating and measuring the SWEP prototype enclosure in the engineering workshop',
    imageFit: 'cover',
    blueprintIcon: 'carpenter',
    role: 'Team Enclosure Lead',
    status: 'Physical Prototype Built',
    tools: ['Wood Fabrication', 'Enclosure Design', 'Budget Planning'],
    details: [
      'Led mechanical enclosure layout and material selection for the team prototype.',
      'Fabricated the physical wooden housing under strict student budget constraints.',
      'Coordinated clearances to house the temperature-responsive environmental hardware.',
    ],
  },
  {
    id: 'nomaari-xm1',
    category: 'ai',
    headerLabel: 'EDGE AI + HARDWARE',
    headerTone: 'signal',
    markerShape: 'square',
    kicker: '5-PERSON TEAM · AI LEAD',
    title: 'Nomaari XM1 (AgroGuard AI)',
    summary:
      'Unites edge MobileNetV2 leaf disease diagnostics (92.31% validation on 7,493 images) with autonomous ESP32-CAM perimeter defense for Nigerian smallholder farms.',
    footerLabel: 'nomaarixm1.vercel.app',
    imageUrl: '/assets/aistudio/image_f4bc1a5a.png',
    imageAlt: 'Nomaari XM1 agricultural intelligence interface showing Field Station 01 and 92.31% validation benchmark',
    imageFit: 'cover-top',
    role: 'AI & Software Lead (5-Person Team)',
    status: 'Live App · Field Station 01',
    tools: ['ESP32-CAM', 'MobileNetV2', 'Python', 'Solar + LiPo', 'GSM Fallback'],
    details: [
      'Edge leaf disease diagnostics powered by MobileNetV2 achieving a 92.31% validation benchmark across 7,493 dataset images.',
      'Pairs foliage diagnostics with autonomous ESP32-CAM perimeter defense (24/7 guard).',
      'Designed around an IP65-sealed enclosure, Solar + LiPo power, and GSM fallback telemetry.',
    ],
    externalUrl: 'https://nomaarixm1.vercel.app/',
    externalLabel: 'Live App ↗',
  },
  {
    id: 'unisent-campus-security',
    category: 'ai',
    headerLabel: 'THIRD PRIZE · GEMMA 4',
    headerTone: 'yellowblock',
    markerShape: 'circle',
    kicker: 'TEAM · BUILD WITH GEMMA',
    title: 'Unisent: Campus Intelligence',
    summary:
      'On-device AI agent powered by Gemma 4 that predicts transport bottlenecks and automates safety alerts across the University of Ilorin. Awarded Third Prize.',
    footerLabel: 'Third Prize · Gemma 4',
    imageUrl: '/assets/aistudio/image_bf10f2bc.png',
    imageAlt: 'Unisent Autonomous Campus Intelligence System winning Third Prize card',
    imageFit: 'contain',
    role: 'Ifeoluwa (HEPHE) · Interdisciplinary Team',
    status: 'Third Prize · Build with Gemma Unilorin',
    tools: ['Gemma 4', 'On-Device AI', 'Systems Prototyping'],
    details: [
      'On-device AI agent powered by Gemma 4 built for the University of Ilorin campus.',
      'Predicts transport bottlenecks and automates campus safety alerts.',
      'Awarded Third Prize at Build with Gemma Unilorin (credited as Ifeoluwa / HEPHE).',
    ],
  },
  {
    id: 'ecoaudit-ng',
    category: 'software',
    headerLabel: 'TOP 5 CAREERFEST 2026',
    headerTone: 'lilacblock',
    markerShape: 'square',
    kicker: 'FOUNDER · MVP STAGE',
    title: 'EcoAudit NG',
    summary:
      'Energy optimisation and carbon footprint estimation MVP for Nigerian businesses. Pre-revenue; AI-assisted recommendations in development.',
    footerLabel: 'ecoauditng.vercel.app',
    imageUrl: '/assets/aistudio/image_5c3c7cc0.png',
    imageAlt: 'EcoAudit NG energy intelligence landing page and dashboard preview',
    imageFit: 'cover-top',
    role: 'Founder',
    status: 'MVP Stage (Pre-revenue) · Top 5 CareerFest 2026',
    tools: ['JavaScript', 'Python', 'Flask', 'Energy Modeling'],
    details: [
      'Built a working web MVP focused on energy optimisation and carbon footprint estimation for Nigerian businesses.',
      'Recognised among the Top 5 projects at CareerFest 2026.',
      'Currently developing AI-assisted energy efficiency recommendations; pre-revenue stage.',
    ],
    externalUrl: 'https://ecoauditng.vercel.app/',
    externalLabel: 'Live MVP ↗',
  },
  {
    id: 'wami-ai',
    category: 'software',
    headerLabel: 'LIVE WEB APP',
    headerTone: 'mintblock',
    markerShape: 'circle',
    kicker: 'APPLIED AI · LOGISTICS',
    title: 'Wámi AI',
    summary:
      'Helps Nigerian delivery businesses understand difficult addresses through natural language, local landmarks, and intelligent location verification.',
    footerLabel: 'wamiai.vercel.app',
    imageUrl: '/assets/aistudio/image_f4864226.png',
    imageAlt: 'Wámi AI landing page showing natural-language Nigerian address clarification and landmark extraction preview',
    imageFit: 'cover-top',
    role: 'Builder',
    status: 'Live Web App · wamiai.vercel.app',
    tools: ['Applied AI', 'Natural Language', 'Location Verification', 'Web App'],
    details: [
      'Clarifies difficult Nigerian delivery addresses using conversational follow-ups and local landmarks (e.g., area, filling station, pharmacy).',
      'Designed for English, Yorùbá, Nigerian Pidgin, and Hausa, with each language tested before being marked supported.',
      'Includes dedicated Vendor Portal and Rider Portal flows with customer pin confirmation before dispatch.',
    ],
    externalUrl: 'https://wamiai.vercel.app/',
    externalLabel: 'Live App ↗',
  },
];

export const EDUCATION_LEVELS: EducationLevel[] = [
  {
    level: '100',
    tag: 'done',
    heading: '100 Level — Foundation Year',
    summary:
      'Completed foundational engineering coursework in mathematics, physics, and introductory engineering principles at the University of Ilorin.',
  },
  {
    level: '200',
    tag: 'done',
    heading: '200 Level — Core Engineering & CAD Start',
    summary:
      'Completed Softrays CAD Training (Dec 2024) and contributed enclosure design and wood fabrication to the SWEP team temperature control prototype.',
  },
  {
    level: '300',
    tag: '2026/2027 · now',
    isCurrent: true,
    heading: '300 Level — First Semester (2026/2027 Session)',
    summary:
      'Advancing mechanical design, SolidWorks assemblies (200+ parts), applied AI prototypes, and preparing for a 3-month SIWES placement in June/July 2027.',
  },
  {
    level: '400',
    tag: 'ahead',
    heading: '400 Level — Industrial Training & Design',
    summary:
      'Upcoming upper-level mechanical engineering coursework following the June/July 2027 SIWES placement period.',
  },
  {
    level: '500',
    tag: '2029',
    heading: '500 Level — Final Year (Expected 2029)',
    summary:
      'Final-year B.Eng. capstone engineering project and graduation from the University of Ilorin.',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'softrays-cad',
    period: 'Dec 2024',
    title: 'CAD training, Softrays',
    tone: 'yellowblock',
    organization: 'Softrays Institute',
    summary:
      'Structured computer-aided design training covering Engineering Design with AutoCAD (2D and 3D), part modeling, and technical drawing workflows.',
    focus: ['AutoCAD 2D & 3D', 'SolidWorks', 'Technical Drawings'],
  },
  {
    id: 'torvix-ai',
    period: 'Oct 2025',
    title: 'Frontend intern, Torvix AI',
    tone: 'blueblock',
    organization: 'Torvix AI',
    summary:
      'Contributed to web interface implementation and frontend engineering workflows in an AI-focused environment.',
    focus: ['JavaScript', 'Frontend UI', 'Git'],
  },
  {
    id: 'gdg-innovation',
    period: 'Nov 2025 to Aug 2026',
    title: 'GDG technical innovation team',
    tone: 'blueblock',
    organization: 'Google Developer Group',
    summary:
      'Collaborated on technical innovation initiatives, student developer projects, and community-led problem solving.',
    focus: ['Prototyping', 'Team Collaboration', 'Applied AI'],
  },
  {
    id: 'cowrywise-ambassador',
    period: 'Dec 2025 to now',
    title: 'Campus ambassador, Cowrywise',
    tone: 'paper',
    organization: 'Cowrywise',
    summary:
      'Represented Cowrywise on campus at the University of Ilorin, supporting student engagement and financial literacy outreach.',
    focus: ['Campus Outreach', 'Community Building'],
  },
  {
    id: 'jci-facilitator',
    period: 'May 2026',
    title: 'AI/ML facilitator, JCI',
    tone: 'mintblock',
    organization: 'JCI',
    summary:
      'Facilitated introductory sessions on artificial intelligence and machine learning concepts for participating learners.',
    focus: ['AI/ML Education', 'Technical Facilitation'],
  },
  {
    id: 'gdg-core-team',
    period: 'Sep 2026 to now',
    title: 'Technical core team, GDG on Campus',
    tone: 'blueblock',
    organization: 'GDG on Campus Unilorin',
    summary:
      'Supports workshops, developer education programs, and hands-on technical facilitation across the campus community.',
    focus: ['Workshops', 'Developer Education', 'Facilitation'],
  },
  {
    id: 'nsbe-tech-lead',
    period: '2026/2027',
    title: 'Technical Lead, NSBE Unilorin',
    tone: 'yellowblock',
    organization: 'NSBE Unilorin',
    summary:
      'Leads STEM outreach, technical programmes, and nsbeunilorin.org web development for the chapter.',
    focus: ['STEM Outreach', 'Technical Programmes', 'nsbeunilorin.org'],
  },
];

export const MECHANICAL_TOOLS: ToolItem[] = [
  { name: 'SolidWorks', iconName: 'box', filterTarget: 'mechanical', note: '200+ parts & ~5 multi-part assemblies' },
  { name: 'Sheet Metal', iconName: 'layers', filterTarget: 'mechanical', note: 'Enclosure bends, louvers & ports' },
  { name: 'Assemblies', iconName: 'settings', filterTarget: 'mechanical', note: 'U-joint & motor coupling assemblies' },
  { name: '2D Drawings', iconName: 'drafting-compass', filterTarget: 'mechanical', note: 'Manufacturing-ready documentation' },
  { name: 'Exploded', iconName: 'cuboid', filterTarget: 'mechanical', note: 'Exploded assembly visualization' },
  { name: 'Simulation', iconName: 'activity', filterTarget: 'mechanical', note: 'Mechanical behavior exploration' },
  { name: 'Fabrication', iconName: 'hammer', filterTarget: 'mechanical', note: 'SWEP wooden enclosure build' },
];

export const SOFTWARE_TOOLS: ToolItem[] = [
  { name: 'Python', iconName: 'code-2', filterTarget: 'ai', note: 'Scripting & AI prototyping workflows' },
  { name: 'NumPy/Pandas', iconName: 'table-2', filterTarget: 'software', note: 'Structured data analysis' },
  { name: 'Flask', iconName: 'terminal', filterTarget: 'software', note: 'Lightweight Python web APIs' },
  { name: 'JavaScript', iconName: 'file-code-2', filterTarget: 'software', note: 'Frontend & MVP interfaces' },
  { name: 'ESP32-CAM', iconName: 'cpu', filterTarget: 'ai', note: 'Nomaari XM1 perimeter & camera capture' },
  { name: 'Arduino / PIR', iconName: 'radio', filterTarget: 'ai', note: 'Embedded sensing & triggers' },
  { name: 'Git', iconName: 'git-branch', filterTarget: 'software', note: 'Version control & collaboration' },
];

export const EXPERIENCE_CREDENTIAL_MAP: Record<string, string> = {
  'softrays-cad': 'softrays-autocad',
  'gdg-innovation': 'gdg-innovation-2026',
  'cowrywise-ambassador': 'cowrywise-ambassador',
  'jci-facilitator': 'jci-tech-elementary',
  'nsbe-tech-lead': 'nsbe-nli-2026',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'softrays-autocad',
    group: 'training',
    institution: 'Softrays Institute',
    programme: 'Engineering Design with AutoCAD (2D and 3D)',
    category: 'Mechanical CAD',
    date: '2025',
    tone: 'mintblock',
    description:
      'Certificate award from Softrays Institute (Ilorin, Kwara State) for completing training in Engineering Design with AutoCAD (2D and 3D).',
    imageUrl: '/assets/aistudio/Ex-CAD_0a35cf44.jpg',
    imageAlt: 'Softrays Institute certificate in Engineering Design with AutoCAD 2D and 3D',
  },
  {
    id: 'yali-renewable-energy',
    group: 'training',
    institution: 'YALI Network',
    programme: 'Understanding Renewable Energy',
    category: 'Energy Systems',
    date: 'Sep 6, 2025',
    tone: 'lilacblock',
    description:
      'Completed the Young African Leaders Initiative (YALI) Network course on Understanding Renewable Energy.',
    imageUrl: '/assets/aistudio/Ex-yalli_e1f42ea2.jpg',
    imageAlt: 'YALI Network certificate for Understanding Renewable Energy',
  },
  {
    id: 'spe-energy4me',
    group: 'service',
    institution: 'SPE International',
    programme: 'Energy4me Ambassador — Volunteer',
    category: 'Volunteering',
    date: '2026',
    tone: 'blueblock',
    description:
      'League of SPE Volunteers Certificate of Recognition for serving as a 2026 Energy4me Ambassador.',
    imageUrl: '/assets/aistudio/v-spe_2856eb8a.jpg',
    imageAlt: 'SPE International 2026 Energy4me Ambassador Certificate of Recognition',
  },
  {
    id: 'nuesa-bootcamp-2026',
    group: 'service',
    institution: 'NUESA Unilorin Chapter',
    programme: 'Volunteer — NUESA Bootcamp 2026',
    category: 'Volunteering',
    date: '2026',
    tone: 'signal',
    description:
      'Certificate of Volunteering in recognition of service throughout the 6-week intensive NUESA Bootcamp 2026 program.',
    imageUrl: '/assets/aistudio/v-nuesa_fd3bb290.jpg',
    imageAlt: 'NUESA Unilorin Bootcamp 2026 Certificate of Volunteering',
  },
  {
    id: 'nsbe-njtd-writing-2026',
    group: 'training',
    institution: 'NSBE Unilorin × NJTD',
    programme: 'Research & Technical Writing Workshop 2026',
    category: 'Research & Writing',
    date: 'Dec 18, 2026',
    tone: 'mintblock',
    description:
      'Certificate of Completion for the 3-day intensive Research & Technical Writing Workshop 2026 hosted by NSBE Unilorin and the Nigerian Journal of Technological Development (NJTD).',
    imageUrl: '/assets/aistudio/IMG_20261224_065415_241_6f711055.jpg',
    imageAlt: 'NSBE Unilorin and NJTD Certificate of Completion for Research and Technical Writing Workshop 2026',
  },
  {
    id: 'mit-data-ml',
    group: 'training',
    institution: 'MIT Open Learning',
    programme: 'Foundations of Data Analytics and Machine Learning',
    category: 'AI & Data',
    date: 'Jun 14, 2026',
    tone: 'yellowblock',
    description:
      'Completed all requirements for Foundations of Data Analytics and Machine Learning from Massachusetts Institute of Technology Open Learning.',
    certificateId: 'fb3c2dd4-e97f-4fee-b8b1-02f2f60d69c9',
    imageUrl: '/assets/aistudio/ex-ML_56507a4f.png',
    imageAlt: 'MIT Open Learning certificate for Foundations of Data Analytics and Machine Learning',
  },
  {
    id: 'mit-universal-ai',
    group: 'training',
    institution: 'MIT Open Learning',
    programme: 'Introduction to Universal AI',
    category: 'AI & Data',
    date: 'Jun 14, 2026',
    tone: 'blueblock',
    description:
      'Completed all requirements for Introduction to Universal AI from Massachusetts Institute of Technology Open Learning.',
    certificateId: '2a14be6e-018e-4034-a65b-56eda968e270',
    imageUrl: '/assets/aistudio/ex-universal-ai-MITpng_49f6f533.png',
    imageAlt: 'MIT Open Learning certificate for Introduction to Universal AI',
  },
  {
    id: 'nasa-open-science',
    group: 'training',
    institution: 'NASA',
    programme: 'Open Science Essentials',
    category: 'Open Science',
    date: 'Dec 15, 2026',
    tone: 'blueblock',
    description:
      'Certificate of Achievement awarded for completing NASA’s Open Science Essentials curriculum under the Science Mission Directorate.',
    imageUrl: '/assets/aistudio/OPENSCIENCE_5eeab6c6.jpg',
    imageAlt: 'NASA Certificate of Achievement for Open Science Essentials awarded to Ifeoluwa Akinpelu',
  },
  {
    id: 'unilever-design-thinking',
    group: 'training',
    institution: 'Unilever FutureX',
    programme: 'Level-Up 2.0 — Design Thinking from a Business Perspective',
    category: 'Product Design',
    date: 'Mar 11, 2025',
    tone: 'blueblock',
    description:
      'Unilever Campus Ambassadors Program certificate covering conceptualizing and delivering customer-focused solutions.',
    imageUrl: '/assets/aistudio/Ex-Unilever_86f3ecaa.jpg',
    imageAlt: 'Unilever FutureX Level-Up 2.0 Design Thinking certificate',
  },
  {
    id: 'nsbe-rain-uiux',
    group: 'training',
    institution: 'NSBE Unilorin × RAIN',
    programme: 'UI/UX Skill — Tech Bootcamp',
    category: 'Product Design',
    date: 'Jan 11, 2025',
    tone: 'yellowblock',
    description:
      'Certificate of Participation for completing UI/UX skill training at the NSBE Unilorin Tech Bootcamp with RAIN.',
    imageUrl: '/assets/aistudio/Ex-NSBE002_5d7f7835.jpg',
    imageAlt: 'NSBE Unilorin and RAIN Tech Bootcamp UI/UX certificate',
  },
  {
    id: 'nsbe-nli-2026',
    group: 'service',
    institution: 'NSBE (UNILORIN × FUTA × KWASU)',
    programme: 'National Leadership Institute (NLI)',
    category: 'Leadership',
    date: 'Sep 12–20, 2026',
    tone: 'yellowblock',
    description:
      'Certificate of Recognition for service, dedication, and contributions supporting the National Leadership Institute training program.',
    imageUrl: '/assets/aistudio/Ex-NSBE_37788a04.jpg',
    imageAlt: 'NSBE National Leadership Institute Certificate of Recognition',
  },
  {
    id: 'gdg-innovation-2026',
    group: 'service',
    institution: 'GDG on Campus, University of Ilorin',
    programme: 'Certificate of Service — Technical Innovation Team',
    category: 'Leadership',
    date: '2025/2026',
    tone: 'yellowblock',
    description:
      'In recognition of valuable contribution, dedication, and service to the Technical Innovation Team as a Core Team Member of GDG on Campus, University of Ilorin, during the 2025/2026 session.',
    imageUrl: '/assets/aistudio/gdg_4462d95b.jpg',
    imageAlt: 'GDG on Campus University of Ilorin Certificate of Service for Technical Innovation Team Core Team Member',
  },
  {
    id: 'jci-tech-elementary',
    group: 'service',
    institution: 'JCI Nigeria UNILORIN × Tixe',
    programme: 'Trainer — Tech in Elementary',
    category: 'Training & Outreach',
    date: 'May 6–7, 2026',
    tone: 'mintblock',
    description:
      'Certificate of Appreciation for serving as a trainer during Tech in Elementary, equipping secondary school students with digital and problem-solving skills.',
    imageUrl: '/assets/aistudio/Ex-JCI_15ddf529.jpg',
    imageAlt: 'JCI Nigeria UNILORIN Certificate of Appreciation for Tech in Elementary trainer',
  },
  {
    id: 'fetuils-techhub',
    group: 'service',
    institution: 'FETUILS TechHub',
    programme: 'TechHub Clean-Up & Organization Initiative',
    category: 'Volunteering',
    date: 'UNILORIN',
    tone: 'lilacblock',
    description:
      'Certificate of Volunteer Service for helping prepare the Labs, Studio, and Co-workspace innovation space for future training and projects.',
    imageUrl: '/assets/aistudio/v-fetuils_e5177c79.jpg',
    imageAlt: 'FETUILS TechHub Certificate of Volunteer Service',
  },
  {
    id: 'cowrywise-ambassador',
    group: 'service',
    institution: 'Cowrywise',
    programme: 'Campus Ambassador — University of Ilorin',
    category: 'Ambassador',
    date: 'Dec 2025 – Present',
    tone: 'mintblock',
    description:
      'Selected as a Cowrywise Campus Ambassador from thousands of applicants across 480+ schools (27,228 not selected).',
    imageUrl: '/assets/aistudio/v-cowrywise_8754896b.jpg',
    imageAlt: 'Cowrywise Campus Ambassador badge for Ifeoluwa Akinpelu at University of Ilorin',
    secondaryImageUrl: '/assets/aistudio/v-cowrywise2_418dda7e.jpg',
    secondaryImageAlt: 'Cowrywise Ambassador selection email noting 27,228 applicants across 480+ schools were not selected',
    secondaryLabel: 'Selection Notice',
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    period: '2026/2027',
    title: 'Technical Lead — NSBE Unilorin',
    description: 'STEM outreach, technical programmes, and nsbeunilorin.org development.',
    credentialId: 'nsbe-nli-2026',
  },
  {
    period: 'SEP 2026 – PRESENT',
    title: 'Technical Core Team — GDG Unilorin',
    description: 'Workshops, developer education, and technical facilitation.',
    credentialId: 'gdg-innovation-2026',
  },
  {
    period: 'ACTIVE MEMBERSHIPS',
    title: 'NIMECHE · SPE · The Forge',
    description: 'SPE Energy for Me volunteer and mechanical engineering student researcher.',
    credentialId: 'spe-energy4me',
  },
];
