"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CommuniqueLogo } from "@/components/brand/communique-logo";
import PillNav, { type PillNavItem } from "@/components/react-bits/PillNav";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import type { DashboardSection } from "@/types/dashboard";

export interface DashboardHeaderProps {
  activeSection: DashboardSection;
  onSelectSection: (section: DashboardSection) => void;
  adminEmail?: string;
}

const NAV_ITEMS: PillNavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Upload Photos", href: "#photos" },
  { label: "Write a Blog", href: "#blogs" },
];

const SECTION_BY_HREF: Record<string, DashboardSection> = {
  "#overview": "overview",
  "#photos": "photos",
  "#blogs": "blogs",
};

export function DashboardHeader({
  activeSection,
  onSelectSection,
  adminEmail,
}: DashboardHeaderProps) {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      await authClient.signOut();
    } finally {
      router.push("/login");
      router.refresh();
      setIsSigningOut(false);
    }
  }

  useEffect(() => {
    const syncScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    const frame = window.requestAnimationFrame(syncScroll);
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", syncScroll);
    };
  }, []);

  return (
    <header
      className={
        isScrolled
          ? "fixed inset-x-0 top-0 z-30 border-b border-white/14 bg-[#09090b]/90 shadow-[0_14px_42px_-14px_rgba(0,0,0,0.92)] backdrop-blur-2xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-200"
          : "fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-[#09090b]/76 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-200"
      }
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-4 py-2.5 sm:px-6 md:flex-nowrap md:py-3 lg:px-8">
        <button
          type="button"
          onClick={() => onSelectSection("overview")}
          aria-label="Go to Overview"
          className="flex cursor-pointer items-center gap-3.5 rounded-xl text-left transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#61dca3]/60"
        >
          <CommuniqueLogo className="[&_img]:h-9 md:[&_img]:h-10" />
          <div
            className="hidden h-6 w-px bg-white/12 sm:block"
            aria-hidden="true"
          />
          <div className="hidden flex-col sm:flex">
            <span className="text-xs font-semibold tracking-wide text-white">
              Website Studio
            </span>
            <span className="text-[11px] text-zinc-400">
              Photos &amp; Blogs Manager
            </span>
          </div>
        </button>

        <div className="order-3 flex w-full justify-center md:order-2 md:w-auto">
          <PillNav
            items={NAV_ITEMS}
            activeHref={`#${activeSection}`}
            onItemClick={(item, _index, event) => {
              event.preventDefault();
              const target = item.href
                ? SECTION_BY_HREF[item.href]
                : undefined;
              if (target) onSelectSection(target);
            }}
            theme="dark"
            surface="glass"
            layout="split"
            size="sm"
            hoverEffect="glide"
            indicator="pill"
            highlightColor="#61dca3"
            highlightTextColor="#09090b"
            barColor="rgba(255, 255, 255, 0.045)"
            textColor="#e4e4e7"
            ariaLabel="Studio navigation"
          />
        </div>

        <div className="order-2 flex items-center gap-3 md:order-3">
          <span
            title={adminEmail}
            className="hidden items-center gap-2 rounded-full border border-[#61dca3]/25 bg-[#61dca3]/10 px-3 py-1 text-xs font-medium text-[#8de8bd] lg:inline-flex"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#61dca3] shadow-[0_0_8px_#61dca3]"
            />
            {adminEmail ?? "Website Active"}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isSigningOut}
            onClick={handleSignOut}
            className="cursor-pointer border-white/15 bg-zinc-900/75 text-zinc-200 hover:border-[#61dca3]/45 hover:bg-zinc-900 hover:text-white"
          >
            {isSigningOut ? "Signing Out..." : "Sign Out"}
          </Button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className={
          isScrolled
            ? "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#61dca3]/45 to-transparent opacity-100 transition-opacity duration-200"
            : "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#61dca3]/30 to-transparent opacity-70 transition-opacity duration-200"
        }
      />
    </header>
  );
}
