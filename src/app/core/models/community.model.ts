export interface TimelineEvent {
  date: string;
  title: string;
  location: string;
  description?: string;
}

export interface Article {
  title: string;
  platform: 'Medium' | 'Dev.to' | 'LinkedIn' | 'Blog';
  readTime: string;
  url: string;
  date?: string;
  summary?: string;
}

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  status: 'published' | 'preprint' | 'in-preparation';
  summary: string;
  keywords: string[];
  abstract?: string;
  doi?: string;
  url?: string;
}
