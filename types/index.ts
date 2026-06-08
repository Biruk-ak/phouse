export interface Drink {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  alcoholContent: string;
  ingredients: string[];
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  chefRecommended?: boolean;
  calories?: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  image: string;
  category: "live-music" | "dj" | "sports" | "special";
  featured?: boolean;
  price?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: string;
  suffix?: string;
}
