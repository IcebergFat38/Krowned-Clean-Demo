export interface ServiceItem {
  id: string;
  title: string;
  category: 'residential' | 'commercial' | 'specialty';
  description: string;
  iconName: string;
  features: string[];
  image: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  location: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: string;
}

export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  serviceNeeded: string;
  preferredDate: string;
  message: string;
  squareFeet?: string;
  frequency?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  description: string;
}
