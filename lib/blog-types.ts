export interface TocItem {
  id: string;
  level: 2 | 3;
  text: string;
}

export type MdxBlock =
  | { type: 'heading'; level: 2 | 3; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; name: 'EstimatorCallout' };

export interface BlogPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  locale: 'ar' | 'en';
  category: string;
  tags: string[];
  readingTimeMinutes: number;
}

export interface BlogPost extends BlogPostSummary {
  toc: TocItem[];
  blocks: MdxBlock[];
}