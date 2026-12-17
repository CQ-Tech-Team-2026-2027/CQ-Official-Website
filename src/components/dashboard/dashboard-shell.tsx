"use client";

import { useState } from "react";
import ClickSpark from "@/components/react-bits/ClickSpark";
import { INITIAL_BLOGS, INITIAL_PHOTOS } from "@/config/dashboard";
import { useObjectUrlCleanup } from "@/hooks/use-object-url-cleanup";
import type {
  DashboardSection,
  WebsiteBlog,
  WebsitePhoto,
} from "@/types/dashboard";
import { DashboardHeader } from "./dashboard-header";
import { BlogUploadSection } from "./sections/blog-upload-section";
import { GalleryUploadSection } from "./sections/gallery-upload-section";
import { OverviewSection } from "./sections/overview-section";

export interface DashboardShellProps {
  admin?: {
    name: string;
    email: string;
  };
}

export function DashboardShell({ admin }: DashboardShellProps = {}) {
  const [activeSection, setActiveSection] =
    useState<DashboardSection>("overview");
  const [photos, setPhotos] = useState<WebsitePhoto[]>(INITIAL_PHOTOS);
  const [blogs, setBlogs] = useState<WebsiteBlog[]>(INITIAL_BLOGS);

  useObjectUrlCleanup(() => [
    ...photos
      .filter((photo) => photo.isObjectUrl)
      .map((photo) => photo.imageUrl),
    ...blogs.filter((blog) => blog.isObjectUrl).map((blog) => blog.coverUrl),
  ]);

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
              status: blog.status === "Published" ? "Draft" : "Published",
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
    if (typeof window !== "undefined" && window.scrollY > 4) {
      window.scrollTo({ top: 0, behavior: "smooth" });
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
        adminEmail={admin?.email}
      />

      <div className="mx-auto w-full max-w-6xl px-4 pt-[124px] pb-10 sm:px-6 md:pt-[88px] lg:px-8">
        <div className="min-w-0">
          {activeSection === "overview" ? (
            <OverviewSection
              photos={photos}
              blogs={blogs}
              onNavigate={handleSelectSection}
              onRemovePhoto={handleRemovePhoto}
              onToggleBlogStatus={handleToggleBlogStatus}
              onRemoveBlog={handleRemoveBlog}
            />
          ) : null}

          {activeSection === "photos" ? (
            <GalleryUploadSection
              onPublishPhotos={handlePublishPhotos}
              onOpenOverview={() => handleSelectSection("overview")}
            />
          ) : null}

          {activeSection === "blogs" ? (
            <BlogUploadSection
              onPublishBlog={handlePublishBlog}
              onOpenOverview={() => handleSelectSection("overview")}
            />
          ) : null}
        </div>
      </div>
    </ClickSpark>
  );
}
