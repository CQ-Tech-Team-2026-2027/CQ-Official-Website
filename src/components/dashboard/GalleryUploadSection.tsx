'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from 'react';
import GlareHover from '@/components/react-bits/GlareHover';
import SpotlightCard from '@/components/react-bits/SpotlightCard';
import TiltedCard from '@/components/react-bits/TiltedCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { PhotoAlbum, WebsitePhoto } from './types';

export interface GalleryUploadSectionProps {
  onPublishPhotos: (items: WebsitePhoto[]) => void;
  onOpenOverview: () => void;
}

const PHOTO_ALBUMS: PhotoAlbum[] = ['Events', 'Workshops', 'Campus', 'Team'];

const CARD_STYLE = {
  '--spotlight-card-surface': 'rgba(9, 9, 11, 0.72)',
  '--spotlight-card-border': 'rgba(255, 255, 255, 0.12)',
} as CSSProperties;

interface PendingFile {
  file: File;
  previewUrl: string;
}

function stripExtension(name: string): string {
  return name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim();
}

export function GalleryUploadSection({
  onPublishPhotos,
  onOpenOverview,
}: GalleryUploadSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [album, setAlbum] = useState<PhotoAlbum>('Events');
  const [caption, setCaption] = useState('');
  const [featured, setFeatured] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<PendingFile[]>([]);
  const pendingRef = useRef<PendingFile[]>([]);
  const [feedback, setFeedback] = useState<{
    kind: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    pendingRef.current = pendingFiles;
  }, [pendingFiles]);

  useEffect(
    () => () => {
      pendingRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    },
    [],
  );

  function addFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    const valid = Array.from(fileList).filter((file) =>
      file.type.startsWith('image/'),
    );

    if (valid.length === 0) {
      setFeedback({
        kind: 'error',
        text: 'Please choose image files (PNG, JPG, or WebP).',
      });
      return;
    }

    const nextPending = valid.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setPendingFiles((prev) => [...prev, ...nextPending]);
    if (!title.trim() && valid[0]) {
      setTitle(stripExtension(valid[0].name));
    }
    setFeedback(null);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    addFiles(event.target.files);
    event.target.value = '';
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  }

  function removePending(index: number) {
    setPendingFiles((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (pendingFiles.length === 0) {
      setFeedback({
        kind: 'error',
        text: 'First click or drop at least one photo into the box above.',
      });
      return;
    }

    const todayLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

    const newPhotos: WebsitePhoto[] = pendingFiles.map((entry, index) => {
      const fallbackName = stripExtension(entry.file.name) || 'Website Photo';
      const resolvedTitle =
        title.trim() && pendingFiles.length === 1
          ? title.trim()
          : title.trim()
            ? `${title.trim()} (${index + 1})`
            : fallbackName;

      return {
        id: crypto.randomUUID(),
        title: resolvedTitle,
        caption: caption.trim() || `${album} highlight from Communiqué.`,
        album,
        imageUrl: entry.previewUrl,
        featured,
        publishedAt: todayLabel,
        isObjectUrl: true,
      };
    });

    onPublishPhotos(newPhotos);
    setPendingFiles([]);
    setTitle('');
    setCaption('');
    setFeedback({
      kind: 'success',
      text: `${newPhotos.length} photo${newPhotos.length > 1 ? 's' : ''} added to the website gallery.`,
    });
  }

  const activePreview = pendingFiles[0];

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
      <div className="border-b border-white/10 pb-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#61dca3]/30 bg-[#61dca3]/10 px-3 py-1 text-xs font-medium text-[#8de8bd]">
          Website Gallery
        </span>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
          Upload Photos
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Pick one or more photos from your computer, give them a title, and
          publish them straight to the gallery.
        </p>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <form onSubmit={handleSubmit} className="space-y-4">
          <GlareHover
            width="100%"
            height="auto"
            background={
              isDragging
                ? 'rgba(97, 220, 163, 0.1)'
                : 'rgba(255, 255, 255, 0.025)'
            }
            borderRadius="20px"
            borderColor={
              isDragging ? 'rgba(97, 220, 163, 0.75)' : 'rgba(255, 255, 255, 0.14)'
            }
            glareColor="#61dca3"
            glareOpacity={0.28}
            variant="sheen"
            className="w-full"
          >
            <div
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="Choose photos to upload"
              className="flex w-full cursor-pointer flex-col items-center justify-center gap-2.5 px-6 py-6 text-center"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/avif"
                multiple
                onChange={handleFileChange}
                className="sr-only"
              />
              <div className="flex size-12 items-center justify-center rounded-2xl border border-[#61dca3]/35 bg-[#61dca3]/12 text-[#61dca3]">
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <circle cx="9" cy="10" r="1.5" />
                  <path d="M21 15l-4.5-4.5L9 18" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-white">
                {pendingFiles.length > 0
                  ? `${pendingFiles.length} photo${pendingFiles.length > 1 ? 's' : ''} ready`
                  : 'Click here or drop photos to upload'}
              </p>
              <p className="text-xs text-zinc-400">
                You can select a single photo or a whole folder at once
              </p>
            </div>
          </GlareHover>

          {pendingFiles.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {pendingFiles.map((item, idx) => (
                <div
                  key={item.previewUrl}
                  className="relative overflow-hidden rounded-xl border border-white/15 bg-zinc-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="h-14 w-20 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removePending(idx)}
                    aria-label={`Remove ${item.file.name}`}
                    className="absolute top-1 right-1 flex size-5 cursor-pointer items-center justify-center rounded-full bg-black/75 text-[11px] text-white hover:bg-red-500"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          ) : null}

          <div className="space-y-1.5">
            <Label htmlFor="photo-title" className="text-zinc-200">
              Photo Title
            </Label>
            <Input
              id="photo-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Orientation Day 2026"
              className="h-10 border-white/12 bg-zinc-900/80 px-3.5 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-200">Pick an Album</Label>
            <div className="flex flex-wrap gap-2">
              {PHOTO_ALBUMS.map((item) => {
                const selected = album === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setAlbum(item)}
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
            <Label htmlFor="photo-caption" className="text-zinc-200">
              Short Caption (optional)
            </Label>
            <Input
              id="photo-caption"
              type="text"
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              placeholder="Write a quick note about this moment..."
              className="h-10 border-white/12 bg-zinc-900/80 px-3.5 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-zinc-200 select-none">
            <input
              type="checkbox"
              checked={featured}
              onChange={(event) => setFeatured(event.target.checked)}
              className="size-4 rounded border-white/20 bg-zinc-900 accent-[#61dca3]"
            />
            <span>Highlight this photo near the top of the gallery</span>
          </label>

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

          <Button
            type="submit"
            size="lg"
            className="h-11 w-full cursor-pointer bg-[#61dca3] text-sm font-semibold text-zinc-950 shadow-[0_8px_24px_-6px_rgba(97,220,163,0.45)] hover:bg-[#52c992]"
          >
            Publish Photo to Website
          </Button>
        </form>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-300">
              Live Website Preview
            </span>
            <span className="text-xs text-[#61dca3]">
              How it appears in Gallery
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-white/10 bg-zinc-900/40 p-5">
            <TiltedCard
              imageSrc={activePreview?.previewUrl}
              altText={title || 'Photo preview'}
              captionText={album}
              containerHeight="260px"
              containerWidth="100%"
              imageHeight="260px"
              imageWidth="100%"
              rotateAmplitude={8}
              scaleOnHover={1.03}
              glare={0.34}
              glareColor="#61dca3"
              radius={18}
              showTooltip={true}
              displayOverlayContent={true}
              overlayContent={
                <div className="flex h-full flex-col justify-between bg-linear-to-t from-zinc-950/90 via-zinc-950/20 to-transparent p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#61dca3]/35 bg-zinc-950/80 px-3 py-0.5 text-xs font-medium text-[#61dca3]">
                      {album}
                    </span>
                    {featured ? (
                      <span className="rounded-full border border-white/20 bg-zinc-950/80 px-3 py-0.5 text-xs text-white">
                        Highlighted
                      </span>
                    ) : null}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">
                      {title.trim() || 'Your Photo Title'}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-300">
                      {caption.trim() ||
                        'Choose a photo on the left to see a live preview card.'}
                    </p>
                  </div>
                </div>
              }
            >
              {!activePreview ? (
                <div className="flex h-full w-full items-center justify-center bg-radial from-[#61dca3]/15 via-zinc-900 to-zinc-950">
                  <div className="flex flex-col items-center gap-2 text-zinc-500">
                    <svg
                      className="size-10 text-[#61dca3]/45"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="3" />
                      <circle cx="9" cy="10" r="1.5" />
                      <path d="M21 15l-4.5-4.5L9 18" />
                    </svg>
                    <span className="text-xs">No photo chosen yet</span>
                  </div>
                </div>
              ) : null}
            </TiltedCard>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
