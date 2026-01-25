export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  tags?: string[];
  link?: string;
}

export interface NavItem {
  label: string;
  href: string;
}


export interface ServiceTier {
  id: string;
  name: string;
  description: string;
  deliverables: string[];
  timeline: string;
  price: string;
  priceNote?: string;
  isPopular?: boolean;
  ctaText: string;
}

export interface ServiceCategory {
  id: string;
  label: string;
  subLabel?: string;
  tiers: ServiceTier[];
}

export interface ProcessStep {
  title: string;
  description: string;
}
