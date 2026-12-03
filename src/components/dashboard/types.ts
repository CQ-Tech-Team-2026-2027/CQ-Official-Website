export type DashboardSection = 'overview' | 'photos' | 'blogs';

export type PhotoAlbum = 'Events' | 'Workshops' | 'Campus' | 'Team';

export type BlogTopic =
  | 'Career Tips'
  | 'Events'
  | 'Soft Skills'
  | 'Alumni Stories';

export interface FormFeedback {
  kind: 'error' | 'success';
  text: string;
}

export interface WebsitePhoto {
  id: string;
  title: string;
  caption: string;
  album: PhotoAlbum;
  imageUrl: string;
  featured: boolean;
  publishedAt: string;
  isObjectUrl?: boolean;
}

export interface WebsiteBlog {
  id: string;
  title: string;
  author: string;
  topic: BlogTopic;
  summary: string;
  body: string;
  coverUrl: string;
  readTimeLabel: string;
  status: 'Published' | 'Draft';
  publishedAt: string;
  isObjectUrl?: boolean;
}
