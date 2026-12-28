
export interface NewsArticle {
  id: string;
  image: string;
  imageAlt: string;
  category: string;
  categoryVariant: 'primary' | 'info' | 'success' | 'warning' | 'neutral';
  date: string;
  day: string | number;
  month: string;
  readingTime: number;
  title: string;
  description: string;
  to: string;
}

export interface NewsResultsData {
  featured: NewsArticle;
  articles: NewsArticle[];
  totalArticles: number;
  initialVisibleCount: number;
  loadMoreLabel: string;
}
