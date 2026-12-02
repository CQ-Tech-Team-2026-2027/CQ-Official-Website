import type { Metadata } from 'next';
import { LoginForm } from '@/components/auth/LoginForm';
import { LoginShowcase } from '@/components/auth/LoginShowcase';
import LetterGlitch from '@/components/backgrounds/LetterGlitch';
import { RotatingBorderLight } from '@/components/backgrounds/RotatingBorderLight';

export const metadata: Metadata = {
  title: 'Admin Login | CQ Official Website',
  description:
    'Sign in to the Communiqué IIT Kharagpur admin dashboard to upload photos and publish blogs.',
};

export default function LoginPage() {
  return (
    <main className="dark relative flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-[#09090b] px-4 py-3 text-foreground sm:px-6 sm:py-4 lg:px-8 lg:py-4">
      <div aria-hidden="true" className="absolute inset-0">
        <LetterGlitch
          glitchColors={['#ffffff', '#61dca3']}
          baseOpacity={0.26}
          glitchAmount={0.5}
          speed={0.9}
          flow={0.5}
          clickEffect="tear"
          centerFade={0.12}
          edgeFade={0.14}
          backgroundColor="#09090b"
        />
      </div>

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
    </main>
  );
}
