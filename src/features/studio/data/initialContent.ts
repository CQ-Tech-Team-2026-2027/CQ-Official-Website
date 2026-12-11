import type { WebsiteBlog, WebsitePhoto } from '../types';

export const INITIAL_PHOTOS: WebsitePhoto[] = [
  {
    id: 'photo-sample-1',
    title: 'Orientation & Induction Day',
    caption: 'Welcoming freshers into Communiqué with interactive icebreakers.',
    album: 'Events',
    imageUrl: '/images/dashboard/gallery-keynote.svg',
    featured: true,
    publishedAt: 'Nov 24',
  },
  {
    id: 'photo-sample-2',
    title: 'Public Speaking Bootcamp',
    caption: 'Hands-on stage presence and storytelling workshop at campus.',
    album: 'Workshops',
    imageUrl: '/images/dashboard/gallery-workshop.svg',
    featured: true,
    publishedAt: 'Nov 19',
  },
  {
    id: 'photo-sample-3',
    title: 'Main Building Evening Session',
    caption: 'Open discussion circle with senior mentors and coordinators.',
    album: 'Campus',
    imageUrl: '/images/dashboard/gallery-campus.svg',
    featured: false,
    publishedAt: 'Nov 12',
  },
];

export const INITIAL_BLOGS: WebsiteBlog[] = [
  {
    id: 'blog-sample-1',
    title: 'How to Speak with Confidence in Group Discussions',
    author: 'Communiqué Editorial',
    topic: 'Soft Skills',
    summary:
      'Simple habits that help you structure ideas clearly, listen actively, and stand out naturally.',
    body: 'Great group discussions start long before you speak.\n\nFocus on listening to the first two speakers, jot down one fresh angle, and connect your point to what the group is already building. Clarity always beats volume.',
    coverUrl: '/images/dashboard/blog-speaking.svg',
    readTimeLabel: '2 min read',
    status: 'Published',
    publishedAt: 'Nov 28',
  },
  {
    id: 'blog-sample-2',
    title: 'Preparing Your Story Before Placement Interviews',
    author: 'CQ Career Desk',
    topic: 'Career Tips',
    summary:
      'Turn projects, club experiences, and challenges into memorable two-minute stories interviewers enjoy hearing.',
    body: 'Every interview begins with a variation of "Tell me about yourself."\n\nUse three short beats: what excites you, one real moment where you solved a problem with a team, and where you want to grow next.',
    coverUrl: '/images/dashboard/blog-career.svg',
    readTimeLabel: '3 min read',
    status: 'Published',
    publishedAt: 'Nov 20',
  },
];
