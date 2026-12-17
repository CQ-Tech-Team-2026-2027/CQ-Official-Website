import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { LoginShowcase } from "@/components/auth/login-showcase";
import { RotatingBorderLight } from "@/components/effects/rotating-border-light";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Admin Login",
  description:
    "Sign in to the Communiqué IIT Kharagpur admin dashboard to upload photos and publish blogs.",
  path: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <section
      aria-label="Admin authentication portal"
      className="@container relative z-10 w-full max-w-[1056px] overflow-hidden rounded-[28px] border border-white/12 bg-zinc-950/38 p-3 shadow-[0_28px_80px_-18px_rgba(0,0,0,0.88),inset_0_1px_0_0_rgba(255,255,255,0.22)] backdrop-blur-[6px] sm:p-4 lg:p-4"
    >
      <RotatingBorderLight radiusClassName="rounded-[28px]" />

      <div className="relative z-10 grid items-stretch gap-4 lg:grid-cols-[minmax(340px,380px)_1fr] lg:gap-6">
        <LoginForm />
        <LoginShowcase />
      </div>
    </section>
  );
}
