export type ModuleId =
  | 'console'
  | 'compute'
  | 'storage'
  | 'network'
  | 'cooling'
  | 'power'
  | 'kvm';

export type ProjectCategory =
  | 'All'
  | 'Systems & CUDA'
  | 'ML & Research'
  | 'Open Source & Tools';

export interface RackModuleMeta {
  id: ModuleId;
  number: string;
  unitCode: string;
  hardwareName: string;
  label: string;
  rackUnits: string;
  summary: string;
  yCenter: number;
  height: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface PhilosophyPoint {
  title: string;
  description: string;
}

export interface ProfileData {
  name: string;
  heroTitle: string;
  heroSubtitle: string;
  heroQuote: string;
  heroInstruction: string;
  positioning: string;
  resumeSubtitle: string;
  location: string;
  status: string;
  statusShort: string;
  email: string;
  resumeUrl: string;
  resumeFilename: string;
  aboutIntro: string[];
  professionalObjective: string[];
  engineeringPhilosophy: PhilosophyPoint[];
  contactPrompt: string;
  footerTagline: string;
}

export interface SocialItem {
  id: string;
  label: string;
  portCode: string;
  handle: string;
  url: string;
  isEmail?: boolean;
}

export interface SkillGroupItem {
  label: string;
  items: string[];
}

export interface SkillCategory {
  id: 'core' | 'exploring' | 'tools';
  title: string;
  subtitle: string;
  isExploration?: boolean;
  groups: SkillGroupItem[];
}

export interface ExplorationTopic {
  id: string;
  title: string;
  context: string;
  note: string;
}

export interface ProjectItem {
  id: string;
  bayCode: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  shortDescription: string;
  problemSolved: string;
  stack: string[];
  architectureSummary: string;
  architectureDiagram: string[];
  engineeringDecisions: string[];
  verifiedBenchmarks: string[];
  status: string;
  githubUrl: string;
  huggingfaceUrl?: string;
  demoUrl?: string;
}

export interface EducationRecord {
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  notes: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'education' | 'milestone' | 'status';
  description: string;
}

export interface ExperienceData {
  currentStatus: string;
  education: EducationRecord;
  internships: string[];
  workExperience: string[];
  certifications: string[];
  achievements: string[];
  timeline: TimelineEntry[];
}

export interface PersonalInterest {
  id: 'volleyball' | 'gaming' | 'walking';
  title: string;
  description: string;
}
