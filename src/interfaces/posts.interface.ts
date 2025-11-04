export interface ArticleI {
  thumbnail: string;
  featured: boolean;
  id: string;
}

export interface LanguageI {
  name: string;
}

export interface PostI {
  id: string;
  content: string;
  name: string;
  slug: string;
  thumbnail: string;
  article: ArticleI;
  language: LanguageI;
}
