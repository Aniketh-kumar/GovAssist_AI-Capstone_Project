import type { LucideIcon } from 'lucide-react';

export type Department = {
  id:
    | 'procurement'
    | 'hr'
    | 'finance'
    | 'transport'
    | 'health'
    | 'education';
  name: string;
  icon: LucideIcon;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  fallbackSuggestion?: string;
};
