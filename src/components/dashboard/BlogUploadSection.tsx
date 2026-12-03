'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import GlareHover from '@/components/react-bits/GlareHover';
import SpotlightCard from '@/components/react-bits/SpotlightCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { BlogTopic, WebsiteBlog } from './types';

export interface BlogUploadSectionProps {
  onPublishBlog: (blog: WebsiteBlog) => void;
  onOpenOverview: () => void;
}

const BLOG_TOPICS: BlogTopic[] = [
  'Career Tips',
  'Events',
  'Soft Skills',
  'Alumni Stories',
];

const DEFAULT_COVER_BY_TOPIC: Record<BlogTopic, string> = {
  'Career Tips': '/images/dashboard/blog-career.svg',
  Events: '/images/dashboard/gallery-keynote.svg',
  'Soft Skills': '/images/dashboard/blog-speaking.svg',
  'Alumni Stories': '/images/dashboard/gallery-campus.svg',
};

const CARD_STYLE = {
  '--spotlight-card-surface': 'rgba(9, 9, 11, 0.72)',
  '--spotlight-card-border': 'rgba(255, 255, 255, 0.12)',
} as CSSProperties;

function estimateReadLabel(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export function BlogUploadSection({
  onPublishBlog,
  onOpenOverview,
}: BlogUploadSectionProps) {
  const coverInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [topic, setTopic] = useState<BlogTopic>('Soft Skills');
  const [summary, setSummary] = useState('');
  const [body, setBody] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [coverName, setCoverName] = useState<string | null>(null);
  const [coverPreviewUrl, setCoverPreviewUrl] = useState<string | null>(null);
  const coverRef = useRef<string | null>(null);
  const [feedback, setFeedback] = useState<{
    kind: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    coverRef.current = coverPreviewUrl;
  }, [coverPreviewUrl]);

  useEffect(
    () => () => {
      if (coverRef.current) URL.revokeObjectURL(coverRef.current);
    },
    [],
  );

  function handleCoverSelect(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !file.type.startsWith('image/')) {
      setFeedback({
        kind: 'error',
        text: 'Please choose an image file for the cover photo.',
      });
      return;
    }

    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setCoverPreviewUrl(URL.createObjectURL(file));
    setCoverName(file.name);
    setFeedback(null);
  }

  function clearCover() {
    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setCoverPreviewUrl(null);
    setCoverName(null);
  }

  function saveBlog(status: 'Published' | 'Draft') {
    setFeedback(null);

    if (!title.trim() || !body.trim()) {
      setFeedback({
        kind: 'error',
        text: 'Please enter a blog title and write your story before saving.',
      });
      return;
    }

    const todayLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

    const blog: WebsiteBlog = {
      id: crypto.randomUUID(),
      title: title.trim(),
      author: author.trim() || 'Communiqué Team',
      topic,
      summary:
        summary.trim() || body.trim().replace(/\s+/g, ' ').slice(0, 140),
      body: body.trim(),
      coverUrl: coverPreviewUrl ?? DEFAULT_COVER_BY_TOPIC[topic],
      readTimeLabel: estimateReadLabel(body),
      status,
      publishedAt: todayLabel,
      isObjectUrl: Boolean(coverPreviewUrl),
    };

    onPublishBlog(blog);
    setTitle('');
    setAuthor('');
    setSummary('');
    setBody('');
    setCoverPreviewUrl(null);
    setCoverName(null);
    setPreviewMode(false);

    setFeedback({
      kind: 'success',
      text:
        status === 'Published'
          ? `"${blog.title}" is now live in your website blogs list.`
          : `"${blog.title}" has been saved as a draft.`,
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveBlog('Published');
  }

  return (
    <SpotlightCard
      theme="dark"
      spotlightColor="#61dca3"
      intensity={0.12}
      borderGlow={0.5}
      spotlightSize={320}
      style={CARD_STYLE}
      className="rounded-3xl! p-5! backdrop-blur-xl sm:p-6!"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#61dca3]/30 bg-[#61dca3]/10 px-3 py-1 text-xs font-medium text-[#8de8bd]">
            Website Blogs
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
            Write a Blog
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Share tips, event recaps, or student stories with the campus
            community.
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-white/12 bg-zinc-900/75 p-1">
          <button
            type="button"
            onClick={() => setPreviewMode(false)}
            className={
              !previewMode
                ? 'cursor-pointer rounded-lg bg-[#61dca3] px-3.5 py-1.5 text-xs font-semibold text-zinc-950'
                : 'cursor-pointer rounded-lg px-3.5 py-1.5 text-xs text-zinc-300 hover:text-white'
            }
          >
            Write
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode(true)}
            className={
              previewMode
                ? 'cursor-pointer rounded-lg bg-[#61dca3] px-3.5 py-1.5 text-xs font-semibold text-zinc-950'
                : 'cursor-pointer rounded-lg px-3.5 py-1.5 text-xs text-zinc-300 hover:text-white'
            }
          >
            Preview Story
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="story-title" className="text-zinc-200">
              Blog Title
            </Label>
            <Input
              id="story-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Tips for Your First Presentation"
              className="h-10 border-white/12 bg-zinc-900/80 px-3.5 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="story-author" className="text-zinc-200">
              Author Name
            </Label>
            <Input
              id="story-author"
              type="text"
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder="Your name or team name"
              className="h-10 border-white/12 bg-zinc-900/80 px-3.5 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-zinc-200">Choose a Topic</Label>
          <div className="flex flex-wrap gap-2">
            {BLOG_TOPICS.map((item) => {
              const selected = topic === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTopic(item)}
                  className={
                    selected
                      ? 'cursor-pointer rounded-full bg-[#61dca3] px-4 py-1.5 text-xs font-semibold text-zinc-950 transition-colors'
                      : 'cursor-pointer rounded-full border border-white/14 bg-zinc-900/70 px-4 py-1.5 text-xs text-zinc-300 transition-colors hover:border-[#61dca3]/45 hover:text-white'
                  }
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="story-cover" className="text-zinc-200">
              Cover Picture (optional)
            </Label>
            {coverPreviewUrl ? (
              <button
                type="button"
                onClick={clearCover}
                className="cursor-pointer text-xs text-zinc-400 hover:text-red-300"
              >
                Remove picture
              </button>
            ) : null}
          </div>

          <GlareHover
            width="100%"
            height="auto"
            background="rgba(255, 255, 255, 0.02)"
            borderRadius="16px"
            borderColor="rgba(255, 255, 255, 0.12)"
            glareColor="#61dca3"
            glareOpacity={0.24}
            variant="streak"
            className="w-full"
          >
            <div
              onClick={() => coverInputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  coverInputRef.current?.click();
                }
              }}
              role="button"
              tabIndex={0}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5"
            >
              <input
                id="story-cover"
                ref={coverInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/avif"
                onChange={handleCoverSelect}
                className="sr-only"
              />
              <div className="min-w-0 text-left">
                <p className="truncate text-sm font-medium text-zinc-200">
                  {coverName ?? 'Add a cover picture for your blog card'}
                </p>
                <p className="text-xs text-zinc-500">
                  Leave empty to use a clean Communiqué theme cover automatically
                </p>
              </div>
              {coverPreviewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverPreviewUrl}
                  alt="Cover preview"
                  className="h-12 w-20 shrink-0 rounded-lg border border-white/15 object-cover"
                />
              ) : (
                <span className="shrink-0 rounded-lg border border-white/15 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200">
                  Choose Image
                </span>
              )}
            </div>
          </GlareHover>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="story-summary" className="text-zinc-200">
            Short Summary (optional)
          </Label>
          <textarea
            id="story-summary"
            rows={2}
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            placeholder="Write a one or two line intro that appears on the blog list..."
            className="w-full rounded-xl border border-white/12 bg-zinc-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus-visible:border-[#61dca3] focus-visible:ring-3 focus-visible:ring-[#61dca3]/25"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="story-body" className="text-zinc-200">
              Your Story
            </Label>
            <span className="text-xs text-zinc-400">
              {estimateReadLabel(body)}
            </span>
          </div>

          {previewMode ? (
            <article className="min-h-[210px] rounded-2xl border border-white/12 bg-zinc-900/60 p-5">
              <span className="rounded-full border border-[#61dca3]/35 bg-[#61dca3]/10 px-3 py-0.5 text-xs font-medium text-[#61dca3]">
                {topic}
              </span>
              <h2 className="mt-2.5 text-xl font-bold text-white">
                {title.trim() || 'Your Blog Title'}
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                By {author.trim() || 'Communiqué Team'} ·{' '}
                {estimateReadLabel(body)}
              </p>
              <div className="mt-4 text-sm leading-relaxed whitespace-pre-wrap text-zinc-200">
                {body.trim() || 'Start typing your story in Write mode to preview it here.'}
              </div>
            </article>
          ) : (
            <textarea
              id="story-body"
              rows={6}
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="Write your blog story here..."
              className="w-full rounded-xl border border-white/12 bg-zinc-900/80 px-3.5 py-3 text-sm leading-relaxed text-white placeholder:text-zinc-500 outline-none focus-visible:border-[#61dca3] focus-visible:ring-3 focus-visible:ring-[#61dca3]/25"
            />
          )}
        </div>

        {feedback ? (
          <div
            role={feedback.kind === 'error' ? 'alert' : 'status'}
            className={
              feedback.kind === 'error'
                ? 'rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300'
                : 'flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#61dca3]/35 bg-[#61dca3]/10 px-4 py-3 text-xs text-[#8de8bd]'
            }
          >
            <span>{feedback.text}</span>
            {feedback.kind === 'success' ? (
              <button
                type="button"
                onClick={onOpenOverview}
                className="cursor-pointer font-semibold text-white underline underline-offset-4 hover:text-[#61dca3]"
              >
                View in Overview →
              </button>
            ) : null}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => saveBlog('Draft')}
            className="h-11 cursor-pointer border-white/15 bg-zinc-900/80 px-5 text-zinc-200 hover:border-white/30 hover:bg-zinc-900"
          >
            Save as Draft
          </Button>
          <Button
            type="submit"
            size="lg"
            className="h-11 cursor-pointer bg-[#61dca3] px-6 font-semibold text-zinc-950 shadow-[0_8px_24px_-6px_rgba(97,220,163,0.45)] hover:bg-[#52c992]"
          >
            Publish Blog to Website
          </Button>
        </div>
        </form>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-300">
              Live Website Preview
            </span>
            <span className="text-xs text-[#61dca3]">
              How it appears on Blogs
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/40 p-4 sm:p-5">
            <article className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/75 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]">
              <div className="relative h-44 w-full overflow-hidden border-b border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverPreviewUrl ?? DEFAULT_COVER_BY_TOPIC[topic]}
                  alt={title.trim() || 'Blog cover preview'}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
                <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#61dca3]/35 bg-zinc-950/80 px-3 py-0.5 text-xs font-medium text-[#61dca3]">
                    {topic}
                  </span>
                  <span className="rounded-full border border-white/15 bg-zinc-950/80 px-2.5 py-0.5 text-[11px] text-zinc-300">
                    {coverPreviewUrl ? 'Custom Cover' : 'Theme Cover'}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <h2 className="line-clamp-2 text-lg font-bold leading-snug text-white">
                    {title.trim() || 'Your Blog Title'}
                  </h2>
                  <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-zinc-300">
                    {summary.trim() ||
                      body.trim() ||
                      'Start writing on the left to preview how your blog card will look to readers on the website.'}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-zinc-400">
                  <span className="truncate">
                    By {author.trim() || 'Communiqué Team'}
                  </span>
                  <span className="shrink-0 font-medium text-zinc-300">
                    {estimateReadLabel(body)}
                  </span>
                </div>
              </div>
            </article>

            <p className="mt-3 px-1 text-[11px] text-zinc-400">
              Your full story opens in a clean reader view whenever visitors
              click this card.
            </p>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
