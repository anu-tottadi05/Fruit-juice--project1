/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  category: "juice" | "service" | "package";
  image: string;
  rating: number;
  tags: string[];
  isBestSeller?: boolean;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  iconName: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  image: string;
  date: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  socials: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  badge?: string;
  popular?: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "delivery" | "freshness" | "orders" | "payments" | "custom";
}
