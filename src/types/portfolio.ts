export type AppStage = 'opening' | 'profile' | 'home';

export type ViewerProfileId = 'recruiter' | 'developer' | 'explorer';

export type SectionKey =
  | 'about'
  | 'projects'
  | 'journey'
  | 'skills'
  | 'experience'
  | 'certifications'
  | 'resume'
  | 'contact';

export interface ViewerProfile {
  id: ViewerProfileId;
  name: string;
  tagline: string;
  description: string;
  accentColor: 'blue' | 'orange' | 'red';
  badge: string;
  sectionOrder: SectionKey[];
}

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI / ML' | 'Systems & IoT';

export type ProjectArtworkTheme =
  | 'sleep-ml'
  | 'trusthire'
  | 'classroom'
  | 'library'
  | 'segmentiq'
  | 'iot-health'
  | 'spark';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  date: string;
  category: Exclude<ProjectCategory, 'All'>;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  artworkTheme: ProjectArtworkTheme;
  /** Optional custom thumbnail image path (e.g. '/images/project.png') */
  thumbnailUrl?: string;
  featured?: boolean;
  seriesTag: string;
}

export interface EpisodeItem {
  number: number;
  title: string;
  duration: string;
  summary: string;
  tags: string[];
}

export interface SeasonItem {
  seasonNumber: number;
  title: string;
  subtitle: string;
  timeframe: string;
  accent: 'blue' | 'orange' | 'red';
  episodes: EpisodeItem[];
}

export interface SkillItem {
  name: string;
  note?: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: 'blue' | 'orange' | 'red';
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  milestoneTitle?: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  status?: string;
  stream?: string;
  coordinates?: string;
  documentId?: string;
  coursework?: string[];
  accomplishments?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  employmentType: 'Research Internship';
  organization: string;
  location: string;
  period: string;
  focusAreas: string[];
  bullets: string[];
  paperTitle?: string;
}

export interface CodingProfileItem {
  platform: string;
  headline: string;
  details: string;
  accent: 'blue' | 'orange' | 'red';
  profileUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  description: string;
  status: 'Verified Completed' | 'Learning Program / Pending Verification';
  /** Add certificate image path inside public/ later (e.g. '/certificates/oracle.png') */
  imageUrl?: string;
  /** Add official verification credential link later */
  credentialUrl?: string;
}

export interface PersonalInfo {
  fullName: string;
  displayBrand: string;
  role: string;
  subHeadline: string;
  university: string;
  academicStatus: string;
  cgpa: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubUsername: string;
  /** Replace empty string with your exact LinkedIn profile URL */
  linkedinUrl: string;
  leetcodeUrl: string;
  codolioUrl: string;
  /** Place your headshot at public/profile.jpg or update this path */
  profileImageUrl: string;
  resumePdfPath: string;
  resumeDownloadName: string;
  objective: string;
  professionalGoal: string;
  interests: string[];
  aboutParagraphs: string[];
}
