/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'toothbrush' | 'toothpaste' | 'soap' | 'candle';
  price: number;
  rating: number;
  reviewsCount: number;
  tagline: string;
  description: string;
  ingredients: string[];
  ritual: string;
  packaging: string;
  sourcing: string;
  image: string;
  scentProfile: {
    primary: string;
    secondary: string;
    intensity: 'Mild' | 'Medium' | 'Rich' | 'Intense';
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface RitualRecommendation {
  title: string;
  description: string;
  stepByStep: string[];
  recommendedBundle: string[]; // array of product IDs
  vedicWisdom: string;
  error?: string;
}
