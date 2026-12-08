export type Locale = 'en' | 'ar';

export interface SvgIconData {
  viewBox: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: string;
  strokeLinecap?: string;
  strokeLinejoin?: string;
  innerHtml: string;
}

export interface SkillItem {
  name: string;
  colorClass: string;
  svg: SvgIconData;
}

export type SkillCategoryKey =
  | 'All'
  | 'Main'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Tools';

export interface MarqueeSkillItem {
  name: string;
  spanClass: string;
  svg: SvgIconData;
}

export interface ProjectChip {
  sectionLabel: string;
  href: string;
  prefix: string;
  label: string;
}

export interface ProjectTechIcon {
  name: string;
  colorClass: string;
  svg: SvgIconData;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export type ProseBlock =
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; html: string }
  | { type: 'list'; items: string[] };

export interface PageMetaData {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: 'website' | 'article';
  headJsonLd: string[];
  mainJsonLd: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  featured: boolean;
  featuredLabel: string | null;
  hoverLabel: string;
  backLabel: string;
  chip: ProjectChip | null;
  techStackLabel: string;
  techIcons: ProjectTechIcon[];
  sourceUrl: string | null;
  sourceLabel: string | null;
  privateSourceLabel?: string | null;
  demoUrl: string | null;
  demoLabel: string | null;
  cta?: {
    prompt: string;
    linkLabel: string;
    href: string;
  } | null;
  screenshots: ProjectScreenshot[];
  proseBlocks: ProseBlock[];
  meta: PageMetaData;
}

export interface CareerEntry {
  id: string;
  logoSrc: string;
  logoAlt: string;
  role: string;
  organization: string;
  organizationUrl?: string | null;
  location: string;
  startDate: string;
  endDate: string;
  duration: string;
  employmentType: string;
  workMode: string;
}

export interface EducationEntry {
  logoSrc: string;
  logoAlt: string;
  institution: string;
  degree: string;
  field?: string | null;
  startYear: string;
  endYear: string;
  location: string;
  gpa: string;
  chip: {
    sectionLabel: string;
    href: string;
    prefix: string;
    label: string;
  } | null;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  imageSrc: string;
  imageAlt: string;
  hoverLabel: string;
  badges: string[];
  issuedText: string;
  credentialUrl: string;
}

export interface TestimonialTopic {
  id: string;
  label: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  avatarUrl: string;
  role: string;
  companyOrProject: string;
  relationship: string;
  topicId: string;
  topicLabel: string;
  rating: number;
  linkedinUrl: string;
  feedback: string;
  footerTag: string;
}

export interface ContactChannel {
  id: 'email' | 'whatsapp' | 'linkedin' | 'github';
  title: string;
  description: string;
  actionLabel: string;
  actionPrefix: string;
  href: string;
  gradientClass: string;
  textClass: string;
  buttonBgClass: string;
  copyAriaLabel?: string;
  copyValue?: string;
}
