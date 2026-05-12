import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const STUDY_THEME = {
  colors: {
    black: '#000000',
    graphite: '#1A1A1A',
    electricBlue: '#3B82F6',
    neonPurple: '#8B5CF6',
    white: '#FFFFFF',
  },
  animations: {
    transition: { type: 'spring', damping: 20, stiffness: 100 },
  }
};
