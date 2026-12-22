export type Discipline = 'dev' | 'design' | 'va';

export type MockupVariant =
  | 'fullstack-app'
  | 'backend-api'
  | 'wordpress-site'
  | 'mobile-app'
  | 'brand-identity'
  | 'print-poster'
  | 'inbox-calendar'
  | 'data-research';

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface ProfileData {
  brandName: string;
  roleTitle: string;
  heroHeadline: string;
  heroHighlight: string;
  heroLead: string;
  availabilityText: string;
  aboutHeading: string;
  aboutBio: string;
  aboutPhilosophy: string;
  location: string;
  timezone: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  behanceUrl: string;
  instagramUrl: string;
  resumeUrl: string;
  portraitUrl: string;
  metrics: MetricItem[];
}

export interface ServiceItem {
  id: string;
  index: string;
  discipline: Discipline;
  title: string;
  description: string;
  tools: string[];
}

export interface OutcomeMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  discipline: Discipline;
  categoryLabel: string;
  year: string;
  duration: string;
  role: string;
  tagline: string;
  summary: string;
  challenge: string;
  approach: string[];
  deliverables: string[];
  tools: string[];
  outcomes: OutcomeMetric[];
  mockupVariant: MockupVariant;
  customImageUrl?: string;
  externalUrl?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  discipline: Discipline;
  outcome: string;
}

export interface PortfolioData {
  profile: ProfileData;
  services: ServiceItem[];
  caseStudies: CaseStudy[];
  testimonials: Testimonial[];
}
