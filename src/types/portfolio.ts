export type ProjectCategory =
  | "All"
  | "Artificial Intelligence"
  | "Machine Learning"
  | "Generative AI"
  | "Mobile Application Development"
  | "Web Development"
  | "Conceptual Projects";

export type ProjectStatus =
  | "In Progress"
  | "Prototype"
  | "Experimental"
  | "Concept / Learning"
  | "Proposed Concept"
  | "Completed";

export type ProjectVisualVariant =
  | "pragna"
  | "cart"
  | "nammy"
  | "logic"
  | "traffic"
  | "expense"
  | "sentiment"
  | "wine"
  | "fruit"
  | "gpt2"
  | "diffusion"
  | "gan"
  | "food"
  | "supercar"
  | "ocean"
  | "aoi";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectCategory, "All">[];
  status: ProjectStatus;
  shortDescription: string;
  fullDescription: string;
  problemOrPurpose: string;
  tags: string[];
  visualVariant: ProjectVisualVariant;
  featured?: boolean;
  isConceptual?: boolean;
  screenshots: { src: string; alt: string }[];
  githubUrl: string;
  liveDemoUrl: string;
  editableNote?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "code" | "sparkles" | "palette" | "users";
  skills: {
    name: string;
    note?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: "Internship" | "Campus Role";
  description: string;
  highlights: string[];
}

export interface ActivityItem {
  id: string;
  organization: string;
  role: string;
  affiliation: string;
  description: string;
  accent: "primary" | "secondary";
  initiatives: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  fileUrl?: string;
  previewImage?: string;
  credentialNote?: string;
}

export interface GalleryItem {
  src: string;
  title: string;
  caption?: string;
  tag?: string;
  date?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  description: string;
  highlight?: string;
  projectSlug?: string;
}

export interface SocialLinks {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  instagram: string;
  siteUrl: string;
}

export interface PortfolioConfig {
  brand: {
    monogram: string;
    fullName: string;
    footerTagline: string;
  };
  hero: {
    greeting: string;
    headline: string;
    rotatingRoles: string[];
    description: string;
    currentFocus: string;
    showAvailabilityBadge: boolean;
    profileImage: string;
  };
  about: {
    whoIAm: string;
    whatIDo: string[];
    whatDrivesMe: string;
    education: {
      degree: string;
      specialization: string;
      department: string;
      institution: string;
      location: string;
      expectedGraduation: string;
      academicDetails: string;
    };
  };
  socials: SocialLinks;
  location: string;
  resume: {
    publicPath: string;
    fileName: string;
  };
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  activities: ActivityItem[];
  certifications: CertificateItem[];
  achievements: AchievementItem[];
  gallery: GalleryItem[];
  contact: {
    headline: string;
    description: string;
  };
}
