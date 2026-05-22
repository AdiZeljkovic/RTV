export interface Article {
  id: string;
  title: string;
  summary?: string;
  category: string;
  imageUrl: string;
  timestamp: string;
  isFeatured?: boolean;
}

export interface TVShow {
  id: string;
  name: string;
  time: string;
  isLive?: boolean;
}
