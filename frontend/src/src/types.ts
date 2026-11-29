export type PageId = 
  | 'home' 
  | 'hormonal-guide' 
  | 'reproductive-guide' 
  | 'symptoms' 
  | 'diagnosis' 
  | 'treatment' 
  | 'faqs';

export interface Symptom {
  id: string;
  name: string;
  icon: string;
  category: 'Menstrual' | 'Metabolic' | 'Systemic' | 'Physical' | 'Mood';
  description?: string;
  relatedConditions: string[];
}

export interface ConditionInfo {
  id: string;
  name: string;
  icon: string;
  category: string;
  definition: string;
  commonSymptoms: string[];
  causes: string;
  evaluation: string;
  treatment: string;
  warningText?: string;
  stats?: { label: string; value: string }[];
}

export interface DiagnosticMethod {
  id: string;
  title: string;
  icon: string;
  category: string;
  description: string;
  whatItMeasures: string;
  preparation: string;
  commonIndications: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'All' | 'Hormones' | 'Women\'s Health' | 'Men\'s Health' | 'Fertility' | 'Treatments';
}

export interface Specialist {
  id: string;
  name: string;
  title: string;
  specialty: string;
  hospital: string;
  rating: number;
  reviewsCount: number;
  availableNext: string;
  avatar: string;
  tags: string[];
  telehealth: boolean;
}
