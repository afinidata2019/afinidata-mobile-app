export interface FeaturedActivityResp {
  count: number;
  next: null | string;
  previous: null | string;
  results: Activity[];
}

export interface Activity {
  id: number;
  lang: string;
  slug: string;
  img_link: string | null;
  post: Post;
  default_img: null | string;
  title: string;
}

export interface Articles {
  id: number;
  name: string;
  slug: string;
  article: Article;
  img_link: string | null;
}

export interface Article {
  id: number;
  thumbnail: string;
}

export interface Post {
  id: number;
  thumbnail: string;
}

export interface Tip {
  id: number;
  title: string;
  text: string;
  user_id: number;
  instance: string;
  activities: Activity[];
  articles: Articles[];
}
