"use client";

import type { ReactNode } from "react";
import SpotlightCard, {
  type SpotlightCardProps,
} from "@/components/react-bits/SpotlightCard";
import { STUDIO_CARD_STYLE } from "@/config/dashboard";
import { cn } from "@/lib/utils";

export interface StudioCardProps extends SpotlightCardProps {
  children: ReactNode;
}

/**
 * Shared SpotlightCard container configured with the CQ Website Studio surface theme.
 */
export function StudioCard({
  className,
  style,
  children,
  ...props
}: StudioCardProps) {
  return (
    <SpotlightCard
      theme="dark"
      spotlightColor="#61dca3"
      intensity={0.12}
      borderGlow={0.5}
      spotlightSize={320}
      style={{ ...STUDIO_CARD_STYLE, ...style }}
      className={cn("rounded-3xl! p-5! backdrop-blur-xl sm:p-6!", className)}
      {...props}
    >
      {children}
    </SpotlightCard>
  );
}
