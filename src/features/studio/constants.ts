import type { CSSProperties } from 'react';
import type { BlogTopic, PhotoAlbum } from './types';

export const STUDIO_CARD_STYLE = {
  '--spotlight-card-surface': 'rgba(9, 9, 11, 0.72)',
  '--spotlight-card-border': 'rgba(255, 255, 255, 0.12)',
} as CSSProperties;

export const STUDIO_INPUT_CLASS =
  'h-10 border-white/12 bg-zinc-900/80 px-3.5 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25';

export const PHOTO_ALBUMS: readonly PhotoAlbum[] = [
  'Events',
  'Workshops',
  'Campus',
  'Team',
];

export const ALBUM_FILTERS: readonly ('All' | PhotoAlbum)[] = [
  'All',
  ...PHOTO_ALBUMS,
];

export const BLOG_TOPICS: readonly BlogTopic[] = [
  'Career Tips',
  'Events',
  'Soft Skills',
  'Alumni Stories',
];

export const DEFAULT_COVER_BY_TOPIC: Record<BlogTopic, string> = {
  'Career Tips': '/images/dashboard/blog-career.svg',
  Events: '/images/dashboard/gallery-keynote.svg',
  'Soft Skills': '/images/dashboard/blog-speaking.svg',
  'Alumni Stories': '/images/dashboard/gallery-campus.svg',
};
