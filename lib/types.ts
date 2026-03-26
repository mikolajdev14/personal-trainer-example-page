export interface NavLink {
  label: string;
  href: string;
}

export interface TrustMetric {
  label: string;
  value: string;
}

export interface Service {
  title: string;
  description: string;
  priceFrom: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  result: string;
  quote: string;
  rating: number;
}

export interface Transformation {
  name: string;
  beforeImage: string;
  afterImage: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}
