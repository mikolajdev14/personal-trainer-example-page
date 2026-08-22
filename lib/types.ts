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
  /** Optional photography for the bento cells that carry a visual. */
  image?: string;
  imageAlt?: string;
  /** Cells marked `accent` carry the volt fill instead of an image. */
  tone?: "plain" | "accent";
}

export interface Step {
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  result: string;
  quote: string;
}

export interface Transformation {
  name: string;
  summary: string;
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
  image: string;
}

export interface AboutPoint {
  title: string;
  text: string;
}
