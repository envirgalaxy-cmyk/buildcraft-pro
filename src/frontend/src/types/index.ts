export interface Project {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Industrial" | "Renovation";
  status: "Completed" | "Ongoing" | "Upcoming";
  location: string;
  year: number;
  description: string;
  longDescription: string;
  beforeImage: string;
  afterImage: string;
  coverImage: string;
  area: string;
  duration: string;
  milestones: Milestone[];
  tags: string[];
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  description: string;
  completed: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  highlight?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  yearsExperience: number;
  specialization: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  suffix?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: number;
}
