import { CarData } from '../types';

export const USAGE_TYPES = [
  { label: 'City Driving', value: 'city' },
  { label: 'Highway Driving', value: 'highway' },
  { label: 'Mixed Driving', value: 'mixed' },
] as const;

export const MAINTENANCE_TOLERANCE = [
  { label: 'Low (DIY maintenance)', value: 'low' },
  { label: 'Medium (Some DIY)', value: 'medium' },
  { label: 'High (Professional only)', value: 'high' },
] as const;

export const COLORS = {
  primary: '#2563eb',
  secondary: '#64748b',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  background: '#f8fafc',
  surface: '#ffffff',
  text: '#1e293b',
  textSecondary: '#64748b',
  border: '#e2e8f0',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const DEAL_CHECK_RULES = {
  maxDocumentationFee: 500,
  maxAddOns: 2,
};

export const RISK_RULES = {
  highMileage: 150000,
  lowAskingPrice: 8000,
  minReliability: 75,
};

export const MODEL_RELIABILITY: Record<string, number> = {
  'honda-civic': 85,
  'toyota-camry': 88,
  'ford-focus': 72,
  'chevy-cruze': 75,
};

export const DEFAULT_MODEL_RELIABILITY = 70;

export const TASK_PRIORITIES = [
  { label: 'Low', value: 'low' },
  { label: 'Medium', value: 'medium' },
  { label: 'High', value: 'high' },
] as const;
