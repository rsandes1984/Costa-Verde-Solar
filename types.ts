import React from 'react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface SavingsCalculation {
  monthlyBill: number;
  annualSavings: number;
  twentyYearSavings: number;
  co2Avoided: number;
}