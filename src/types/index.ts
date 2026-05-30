export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  category: 'Portugal' | 'Brasil Colonial' | 'Império' | 'Literatura Brasileira' | 'República';
  summary: string;
  excerpt: string;
  coverUrl?: string;
  localCover?: any;
  coverGradient: [string, string]; // Fallback gradient colors for premium covers [Primary, Secondary]
  pages: number;
  readingTime: string;
}

export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
  relatedBookId?: string;
  period: string;
}
