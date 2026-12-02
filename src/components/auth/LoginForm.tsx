'use client';

import { useState, type FormEvent } from 'react';
import { RotatingBorderLight } from '@/components/backgrounds/RotatingBorderLight';
import { CommuniqueLogo } from '@/components/brand/CommuniqueLogo';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export interface LoginCredentials {
  username: string;
  password: string;
  securityAnswer: string;
}

export interface LoginFormProps {
  securityQuestion?: string;
  onAuthenticate?: (credentials: LoginCredentials) => Promise<void> | void;
}

const DEFAULT_SECURITY_QUESTION =
  'What is your designated admin verification phrase?';

export function LoginForm({
  securityQuestion = DEFAULT_SECURITY_QUESTION,
  onAuthenticate,
}: LoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: 'error' | 'info';
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const trimmedUsername = username.trim();
    const trimmedAnswer = securityAnswer.trim();

    if (!trimmedUsername || !password || !trimmedAnswer) {
      setFeedback({
        kind: 'error',
        message: 'Complete username, password, and the security answer.',
      });
      return;
    }

    if (!onAuthenticate) {
      setFeedback({
        kind: 'info',
        message:
          'Login form ready. Connect your authentication provider to verify credentials.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await onAuthenticate({
        username: trimmedUsername,
        password,
        securityAnswer: trimmedAnswer,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Authentication failed.';
      setFeedback({ kind: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="@container relative h-full justify-center rounded-2xl border border-white/15 bg-zinc-950/70 py-5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_0_rgba(255,255,255,0.16)] ring-white/10 backdrop-blur-md [--card-spacing:--spacing(5)]">
      <RotatingBorderLight radiusClassName="rounded-2xl" delaySeconds={-3.5} />
      <CardHeader className="relative z-10 space-y-1">
        <div className="mb-1 lg:hidden">
          <CommuniqueLogo />
        </div>
        <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#61dca3] uppercase">
          Admin Access
        </p>
        <CardTitle className="text-xl font-semibold tracking-tight text-white">
          Login
        </CardTitle>
        <CardDescription className="text-xs leading-snug text-zinc-400 sm:text-[13px]">
          Sign in to manage gallery photos, blogs, and cached pages.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit} noValidate className="relative z-10">
        <CardContent className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="username" className="text-zinc-200">
              Username
            </Label>
            <Input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              disabled={isSubmitting}
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="cq-admin"
              className="h-9 border-white/12 bg-zinc-900/80 px-3 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="password" className="text-zinc-200">
                Password
              </Label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="font-mono text-xs text-zinc-400 transition-colors hover:text-[#61dca3] focus-visible:text-[#61dca3] focus-visible:outline-none"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              disabled={isSubmitting}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••••••"
              className="h-9 border-white/12 bg-zinc-900/80 px-3 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25"
            />
          </div>

          <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="space-y-0.5">
              <span className="block font-mono text-[10px] font-medium tracking-wider text-[#61dca3]/90 uppercase">
                Security Question
              </span>
              <p
                id="security-question-prompt"
                className="text-xs leading-snug text-zinc-200 sm:text-[13px]"
              >
                {securityQuestion}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="securityAnswer" className="text-zinc-200">
                  Answer
                </Label>
                <button
                  type="button"
                  onClick={() => setShowAnswer((prev) => !prev)}
                  className="font-mono text-xs text-zinc-400 transition-colors hover:text-[#61dca3] focus-visible:text-[#61dca3] focus-visible:outline-none"
                  aria-label={
                    showAnswer ? 'Hide security answer' : 'Show security answer'
                  }
                >
                  {showAnswer ? 'Hide' : 'Show'}
                </button>
              </div>
              <Input
                id="securityAnswer"
                name="securityAnswer"
                type={showAnswer ? 'text' : 'password'}
                autoComplete="off"
                aria-describedby="security-question-prompt"
                required
                disabled={isSubmitting}
                value={securityAnswer}
                onChange={(event) => setSecurityAnswer(event.target.value)}
                placeholder="Enter your answer"
                className="h-9 border-white/12 bg-zinc-900/80 px-3 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25"
              />
            </div>
          </div>

          {feedback ? (
            <p
              role={feedback.kind === 'error' ? 'alert' : 'status'}
              className={
                feedback.kind === 'error'
                  ? 'rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300'
                  : 'rounded-lg border border-[#61dca3]/30 bg-[#61dca3]/10 px-3 py-2 text-xs text-[#8de8bd]'
              }
            >
              {feedback.message}
            </p>
          ) : null}
        </CardContent>

        <CardFooter className="mt-4 flex-col gap-2 border-t-0 bg-transparent pt-0">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="h-10 w-full cursor-pointer bg-[#61dca3] font-semibold tracking-wide text-zinc-950 shadow-[0_8px_24px_-6px_rgba(97,220,163,0.45)] transition-all hover:bg-[#52c992] focus-visible:ring-[#61dca3]/40"
          >
            {isSubmitting ? 'Verifying...' : 'Login'}
          </Button>
          <p className="text-center text-[11px] text-zinc-500">
            Authorized CQ IIT Kharagpur administrators only.
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
