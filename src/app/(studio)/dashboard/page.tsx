import { Suspense } from "react";
import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { constructMetadata } from "@/lib/seo";
import { requireAdminSession } from "@/server/auth/session";

export const metadata: Metadata = constructMetadata({
  title: "Website Studio",
  description:
    "Browse current website photos and blogs, upload new gallery photos, and write stories for Communiqué.",
  path: "/dashboard",
  noIndex: true,
});

async function AuthenticatedStudio() {
  const admin = await requireAdminSession();

  return <DashboardShell admin={{ name: admin.name, email: admin.email }} />;
}

function StudioLoadingFallback() {
  return (
    <div className="relative z-10 flex min-h-dvh w-full items-center justify-center px-4">
      <div className="rounded-2xl border border-white/12 bg-zinc-950/75 px-5 py-3 text-xs font-medium text-zinc-300 backdrop-blur-xl">
        Verifying administrator session...
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<StudioLoadingFallback />}>
      <AuthenticatedStudio />
    </Suspense>
  );
}
