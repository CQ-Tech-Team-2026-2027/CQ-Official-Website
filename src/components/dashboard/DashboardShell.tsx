'use client';

import { useEffect, useRef, useState } from 'react';
import ClickSpark from '@/components/react-bits/ClickSpark';
import { DashboardHeader } from './DashboardHeader';
import { INITIAL_BLOGS, INITIAL_PHOTOS } from './initialContent';
import { BlogUploadSection } from './sections/BlogUploadSection';
import { GalleryUploadSection } from './sections/GalleryUploadSection';
import { OverviewSection } from './sections/OverviewSection';
import type { DashboardSection, WebsiteBlog, WebsitePhoto } from './types';

export function DashboardShell() {
  const [activeSection, setActiveSection] =
    useState<DashboardSection>('overview');
  const [photos, setPhotos] = useState<WebsitePhoto[]>(INITIAL_PHOTOS);
  const [blogs, setBlogs] = useState<WebsiteBlog[]>(INITIAL_BLOGS);

  const photosRef = useRef<WebsitePhoto[]>(photos);
  const blogsRef = useRef<WebsiteBlog[]>(blogs);

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(() => {
    blogsRef.current = blogs;
  }, [blogs]);

  useEffect(
    () => () => {
      photosRef.current.forEach((photo) => {
        if (photo.isObjectUrl) URL.revokeObjectURL(photo.imageUrl);
      });
      blogsRef.current.forEach((blog) => {
        if (blog.isObjectUrl) URL.revokeObjectURL(blog.coverUrl);
      });
    },
    [],
  );

  function handlePublishPhotos(newPhotos: WebsitePhoto[]) {
    setPhotos((prev) => [...newPhotos, ...prev]);
  }

  function handleRemovePhoto(id: string) {
    setPhotos((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.isObjectUrl) URL.revokeObjectURL(target.imageUrl);
      return prev.filter((item) => item.id !== id);
    });
  }

  function handlePublishBlog(blog: WebsiteBlog) {
    setBlogs((prev) => [blog, ...prev]);
  }

  function handleToggleBlogStatus(id: string) {
    setBlogs((prev) =>
      prev.map((blog) =>
        blog.id === id
          ? {
              ...blog,
              status: blog.status === 'Published' ? 'Draft' : 'Published',
            }
          : blog,
      ),
    );
  }

  function handleRemoveBlog(id: string) {
    setBlogs((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.isObjectUrl) URL.revokeObjectURL(target.coverUrl);
      return prev.filter((item) => item.id !== id);
    });
  }

  function handleSelectSection(section: DashboardSection) {
    setActiveSection(section);
    if (typeof window !== 'undefined' && window.scrollY > 4) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <ClickSpark
      sparkColor="#61dca3"
      sparkSize={9}
      sparkRadius={18}
      sparkCount={7}
      duration={420}
      className="relative z-10 min-h-dvh w-full"
    >
      <DashboardHeader
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-[124px] pb-10 sm:px-6 md:pt-[88px] lg:px-8">
        <div className="min-w-0">
          {activeSection === 'overview' ? (
            <OverviewSection
              photos={photos}
              blogs={blogs}
              onNavigate={handleSelectSection}
              onRemovePhoto={handleRemovePhoto}
              onToggleBlogStatus={handleToggleBlogStatus}
              onRemoveBlog={handleRemoveBlog}
            />
          ) : null}

          {activeSection === 'photos' ? (
            <GalleryUploadSection
              onPublishPhotos={handlePublishPhotos}
              onOpenOverview={() => handleSelectSection('overview')}
            />
          ) : null}

          {activeSection === 'blogs' ? (
            <BlogUploadSection
              onPublishBlog={handlePublishBlog}
              onOpenOverview={() => handleSelectSection('overview')}
            />
          ) : null}
        </div>
      </div>
    </ClickSpark>
  );
}
