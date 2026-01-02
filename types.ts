import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}