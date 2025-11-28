import React from 'react';

export interface Story {
  id: string;
  title: string;
  childName: string;
  age: number;
  videoUrl?: string; // Simulated for now
  thumbnailUrl: string;
  votes: number;
  category: string;
}

export interface Competition {
  id: string;
  title: string;
  deadline: string;
  description: string;
  isActive: boolean;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}