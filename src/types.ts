export interface ServiceProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  deliverable?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'atraccion' | 'capacitacion' | 'organizacional';
  categoryLabel: string;
  iconName: string;
  badge: string;
  targetAudience: string;
  businessImpact: string;
  process: ServiceProcessStep[];
  deliverables: string[];
  methodologyNote?: string;
}

export interface CulturalDriver {
  number: number;
  title: string;
  tagline: string;
  description: string;
  clientBenefit: string;
  iconName: string;
}

export interface ContactFormData {
  fullName: string;
  role: string;
  companyName: string;
  email: string;
  phone: string;
  serviceOfInterest: string;
  companySize: string;
  message: string;
}

export interface VacancyFlyer {
  id: string;
  title: string;
  fileName: string;
  fileType: 'JPG' | 'PNG';
  dataUrl: string;
  createdAt: number;
}

export type DigitalSolutionId = 'talentup-academy' | 'workplace-climate' | 'optimum-ats';

export interface DigitalSolutionDefinition {
  id: DigitalSolutionId;
  name: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  accent: 'sky' | 'emerald' | 'amber';
  iconName: 'GraduationCap' | 'HeartHandshake' | 'Cpu';
}


