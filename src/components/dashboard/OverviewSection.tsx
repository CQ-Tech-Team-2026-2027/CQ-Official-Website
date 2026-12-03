'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { RotatingBorderLight } from '@/components/backgrounds/RotatingBorderLight';
import GlareHover from '@/components/react-bits/GlareHover';
import GradientText from '@/components/react-bits/GradientText';
import SpotlightCard from '@/components/react-bits/SpotlightCard';
import TiltedCard from '@/components/react-bits/TiltedCard';
import { Button } from '@/components/ui/button';
import type {
  DashboardSection,
  PhotoAlbum,
  WebsiteBlog,
  WebsitePhoto,
} from './types';

export interface OverviewSectionProps {
  photos: WebsitePhoto[];
  blogs: WebsiteBlog[];
  onNavigate: (section: DashboardSection) => void;
  onRemovePhoto: (id: string) => void;
  onToggleBlogStatus: (id: string) => void;
  onRemoveBlog: (id: string) => void;
}

const ALBUM_FILTERS: ('All' | PhotoAlbum)[] = [
  'All',
  'Events',
  'Workshops',
  'Campus',
  'Team',
];

const CARD_STYLE = {
  '--spotlight-card-surface': 'rgba(9, 9, 11, 0.72)',
  '--spotlight-card-border': 'rgba(255, 255, 255, 0.12)',
} as CSSProperties;

export function OverviewSection({
  photos,
  blogs,
  onNavigate,
  onRemovePhoto,
  onToggleBlogStatus,
  onRemoveBlog,
}: OverviewSectionProps) {
  const [albumFilter, setAlbumFilter] = useState<'All' | PhotoAlbum>('All');
  const [readingBlog, setReadingBlog] = useState<WebsiteBlog | null>(null);

  useEffect(() => {
    if (!readingBlog) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setReadingBlog(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readingBlog]);

  const visiblePhotos =
    albumFilter === 'All'
      ? photos
      : photos.filter((photo) => photo.album === albumFilter);

  const publishedBlogCount = blogs.filter(
    (blog) => blog.status === 'Published',
  ).length;

  return (
    <div className="flex flex-col gap-5">
      {/* Aesthetic Studio Welcome Banner */}
      <section className="@container relative overflow-hidden rounded-3xl border border-white/12 bg-zinc-950/72 p-5 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.88)] backdrop-blur-xl sm:p-6">
        <RotatingBorderLight radiusClassName="rounded-3xl" delaySeconds={-2} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-8 size-64 rounded-full bg-[#61dca3]/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#61dca3]/30 bg-[#61dca3]/10 px-3 py-1 text-xs font-medium text-[#8de8bd]">
              Communiqué Website Content
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              <GradientText
                colors={['#ffffff', '#61dca3', '#d6ffe7', '#61dca3']}
                animationSpeed={6}
              >
                CQ Content Studio
              </GradientText>
            </h1>
            <p className="text-sm leading-relaxed text-zinc-300">
              Browse photos and blogs currently live on the website, or share
              something new in a couple of clicks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <GlareHover
              borderRadius="14px"
              borderColor="rgba(97, 220, 163, 0.35)"
              background="rgba(97, 220, 163, 0.12)"
              glareColor="#ffffff"
              glareOpacity={0.3}
            >
              <button
                type="button"
                onClick={() => onNavigate('photos')}
                className="flex cursor-pointer items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <svg
                  className="size-4 text-[#61dca3]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <circle cx="9" cy="10" r="1.5" />
                  <path d="M21 15l-4.5-4.5L9 18" />
                </svg>
                Upload Photos
              </button>
            </GlareHover>

            <GlareHover
              borderRadius="14px"
              borderColor="rgba(255, 255, 255, 0.18)"
              background="rgba(255, 255, 255, 0.05)"
              glareColor="#61dca3"
              glareOpacity={0.28}
            >
              <button
                type="button"
                onClick={() => onNavigate('blogs')}
                className="flex cursor-pointer items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-zinc-100"
              >
                <svg
                  className="size-4 text-[#61dca3]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
                Write a Blog
              </button>
            </GlareHover>
          </div>
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 sm:grid-cols-4">
          <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
            <p className="text-xs text-zinc-400">Photos on Website</p>
            <p className="mt-1 text-xl font-bold text-white">{photos.length}</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
            <p className="text-xs text-zinc-400">Featured Photos</p>
            <p className="mt-1 text-xl font-bold text-[#61dca3]">
              {photos.filter((item) => item.featured).length}
            </p>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
            <p className="text-xs text-zinc-400">Published Blogs</p>
            <p className="mt-1 text-xl font-bold text-white">
              {publishedBlogCount}
            </p>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
            <p className="text-xs text-zinc-400">Saved Drafts</p>
            <p className="mt-1 text-xl font-bold text-zinc-200">
              {blogs.length - publishedBlogCount}
            </p>
          </div>
        </div>
      </section>

      {/* Current Photos on the Website */}
      <SpotlightCard
        theme="dark"
        spotlightColor="#61dca3"
        intensity={0.1}
        borderGlow={0.45}
        spotlightSize={340}
        style={CARD_STYLE}
        className="rounded-3xl! p-5! backdrop-blur-xl sm:p-6!"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Current Photos on the Website
            </h2>
            <p className="mt-0.5 text-sm text-zinc-400">
              Photographs saved in your website database and shown in the
              gallery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ALBUM_FILTERS.map((album) => {
              const active = albumFilter === album;
              return (
                <button
                  key={album}
                  type="button"
                  onClick={() => setAlbumFilter(album)}
                  className={
                    active
                      ? 'cursor-pointer rounded-full bg-[#61dca3] px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors'
                      : 'cursor-pointer rounded-full border border-white/12 bg-zinc-900/70 px-3.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-[#61dca3]/40 hover:text-white'
                  }
                >
                  {album}
                </button>
              );
            })}
          </div>
        </div>

        {visiblePhotos.length === 0 ? (
          <div className="mt-5 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-6 py-10 text-center">
            <p className="text-sm font-medium text-zinc-200">
              No photos in {albumFilter === 'All' ? 'the gallery' : albumFilter}{' '}
              yet.
            </p>
            <Button
              type="button"
              onClick={() => onNavigate('photos')}
              className="cursor-pointer bg-[#61dca3] font-semibold text-zinc-950 hover:bg-[#52c992]"
            >
              Upload Your First Photo
            </Button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo) => (
              <div
                key={photo.id}
                className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/45 p-3 transition-colors hover:border-[#61dca3]/35"
              >
                <TiltedCard
                  imageSrc={photo.imageUrl}
                  altText={photo.title}
                  captionText={`${photo.album} · ${photo.publishedAt}`}
                  containerHeight="190px"
                  containerWidth="100%"
                  imageHeight="190px"
                  imageWidth="100%"
                  rotateAmplitude={8}
                  scaleOnHover={1.03}
                  glare={0.32}
                  glareColor="#61dca3"
                  radius={14}
                  showTooltip={true}
                  displayOverlayContent={true}
                  overlayContent={
                    <div className="flex h-full flex-col justify-between bg-linear-to-t from-zinc-950/90 via-zinc-950/15 to-transparent p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#61dca3]/35 bg-zinc-950/80 px-2.5 py-0.5 text-[11px] font-medium text-[#61dca3]">
                          {photo.album}
                        </span>
                        {photo.featured ? (
                          <span className="rounded-full border border-white/20 bg-zinc-950/80 px-2.5 py-0.5 text-[11px] text-white">
                            Highlighted
                          </span>
                        ) : null}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {photo.title}
                        </p>
                      </div>
                    </div>
                  }
                />

                <div className="flex items-center justify-between gap-3 px-1">
                  <div className="min-w-0">
                    <p className="truncate text-xs text-zinc-300">
                      {photo.caption}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500">
                      Added {photo.publishedAt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemovePhoto(photo.id)}
                    className="shrink-0 cursor-pointer rounded-lg border border-white/10 px-2.5 py-1 text-xs text-zinc-400 transition-colors hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </SpotlightCard>

      {/* Current Blogs on the Website */}
      <SpotlightCard
        theme="dark"
        spotlightColor="#61dca3"
        intensity={0.1}
        borderGlow={0.45}
        spotlightSize={340}
        style={CARD_STYLE}
        className="rounded-3xl! p-5! backdrop-blur-xl sm:p-6!"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Current Blogs on the Website
            </h2>
            <p className="mt-0.5 text-sm text-zinc-400">
              Stories and articles saved in your website database.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onNavigate('blogs')}
            className="cursor-pointer border-[#61dca3]/35 bg-[#61dca3]/10 text-[#8de8bd] hover:bg-[#61dca3]/20 hover:text-white"
          >
            + Write New Blog
          </Button>
        </div>

        {blogs.length === 0 ? (
          <div className="mt-5 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-6 py-10 text-center">
            <p className="text-sm font-medium text-zinc-200">
              No blogs written yet.
            </p>
            <Button
              type="button"
              onClick={() => onNavigate('blogs')}
              className="cursor-pointer bg-[#61dca3] font-semibold text-zinc-950 hover:bg-[#52c992]"
            >
              Write Your First Blog
            </Button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 transition-colors hover:border-[#61dca3]/35"
              >
                <div className="relative h-36 w-full overflow-hidden border-b border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={blog.coverUrl}
                    alt={blog.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-zinc-950/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#61dca3]/35 bg-zinc-950/80 px-2.5 py-0.5 text-[11px] font-medium text-[#61dca3]">
                      {blog.topic}
                    </span>
                    <span
                      className={
                        blog.status === 'Published'
                          ? 'rounded-full border border-emerald-400/35 bg-zinc-950/80 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300'
                          : 'rounded-full border border-white/15 bg-zinc-950/80 px-2.5 py-0.5 text-[11px] text-zinc-300'
                      }
                    >
                      {blog.status === 'Published' ? 'Live on Site' : 'Draft'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                  <div>
                    <h3 className="text-base font-semibold leading-snug text-white">
                      {blog.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {blog.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <span className="text-xs text-zinc-400">
                      By {blog.author} · {blog.readTimeLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setReadingBlog(blog)}
                        className="cursor-pointer rounded-lg border border-white/12 px-2.5 py-1 text-xs text-zinc-200 transition-colors hover:border-[#61dca3]/50 hover:text-white"
                      >
                        Read
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleBlogStatus(blog.id)}
                        className="cursor-pointer rounded-lg border border-white/12 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-[#61dca3]/50 hover:text-[#61dca3]"
                      >
                        {blog.status === 'Published' ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveBlog(blog.id)}
                        className="cursor-pointer rounded-lg border border-white/10 px-2.5 py-1 text-xs text-zinc-500 transition-colors hover:border-red-400/40 hover:text-red-300"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </SpotlightCard>

      {/* Simple Reader Modal for Published Blogs */}
      {readingBlog ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={readingBlog.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setReadingBlog(null)}
        >
          <div
            className="max-h-[85dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-zinc-950 p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full border border-[#61dca3]/35 bg-[#61dca3]/10 px-3 py-0.5 text-xs font-medium text-[#61dca3]">
                  {readingBlog.topic}
                </span>
                <h3 className="mt-2.5 text-xl font-bold text-white">
                  {readingBlog.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  By {readingBlog.author} · {readingBlog.publishedAt} ·{' '}
                  {readingBlog.readTimeLabel}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setReadingBlog(null)}
                className="cursor-pointer border-white/15 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
              >
                Close
              </Button>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={readingBlog.coverUrl}
                alt={readingBlog.title}
                className="h-48 w-full object-cover"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed whitespace-pre-wrap text-zinc-200">
              {readingBlog.body}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
