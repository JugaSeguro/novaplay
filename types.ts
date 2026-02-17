// Fix: Added React import to resolve namespace issues for React.ReactNode
import React from 'react';

export interface Service {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  highlight: string;
  link?: string;
  icon: React.ReactNode;
}

export interface Plan {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  cta: string;
}

export interface Step {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}