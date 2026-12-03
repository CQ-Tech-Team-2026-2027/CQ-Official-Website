import type { Metadata } from 'next';
import LetterGlitch from '@/components/backgrounds/LetterGlitch';
import { DashboardShell } from '@/components/dashboard/DashboardShell';

export const metadata: Metadata = {
  title: 'Website Studio | CQ Official Website',
  description:
    'Browse current website photos and blogs, upload new gallery photos, and write stories for Communiqué.',
};

export default function DashboardPage() {
  return (
    <main className="dark relative min-h-dvh w-full overflow-x-clip bg-[#09090b] text-foreground">
      <div aria-hidden="true" className="fixed inset-0">
        <LetterGlitch
          glitchColors={['#ffffff', '#61dca3']}
          baseOpacity={0.12}
          glitchAmount={0.28}
          speed={0.75}
          flow={0.4}
          clickEffect="none"
          centerFade={0.62}
          edgeFade={0.18}
          backgroundColor="#09090b"
        />
      </div>

      <DashboardShell />
    </main>
  );
}
