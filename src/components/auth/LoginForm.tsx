'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { RotatingBorderLight } from '@/components/effects/RotatingBorderLight';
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

interface RevealableFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  revealed: boolean;
  onToggleReveal: () => void;
  hideAriaLabel: string;
  showAriaLabel: string;
  autoComplete: string;
  placeholder: string;
  disabled: boolean;
  ariaDescribedBy?: string;
}

function RevealableField({
  id,
  label,
  value,
  onChange,
  revealed,
  onToggleReveal,
  hideAriaLabel,
  showAriaLabel,
  autoComplete,
  placeholder,
  disabled,
  ariaDescribedBy,
}: RevealableFieldProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id} className="text-zinc-200">
          {label}
        </Label>
        <button
          type="button"
          onClick={onToggleReveal}
          className="font-mono text-xs text-zinc-400 transition-colors hover:text-[#61dca3] focus-visible:text-[#61dca3] focus-visible:outline-none"
          aria-label={revealed ? hideAriaLabel : showAriaLabel}
        >
          {revealed ? 'Hide' : 'Show'}
        </button>
      </div>
      <Input
        id={id}
        name={id}
        type={revealed ? 'text' : 'password'}
        autoComplete={autoComplete}
        aria-describedby={ariaDescribedBy}
        required
        disabled={disabled}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-9 border-white/12 bg-zinc-900/80 px-3 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25"
      />
    </div>
  );
}

export function LoginForm({
  securityQuestion = DEFAULT_SECURITY_QUESTION,
  onAuthenticate,
}: LoginFormProps) {
  const router = useRouter();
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

    if (!onAuthenticate) {
      router.push('/dashboard');
      return;
    }

    const trimmedUsername = username.trim();
    const trimmedAnswer = securityAnswer.trim();

    if (!trimmedUsername || !password || !trimmedAnswer) {
      setFeedback({
        kind: 'error',
        message: 'Complete username, password, and the security answer.',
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

          <RevealableField
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
            revealed={showPassword}
            onToggleReveal={() => setShowPassword((prev) => !prev)}
            hideAriaLabel="Hide password"
            showAriaLabel="Show password"
            autoComplete="current-password"
            placeholder="••••••••••••"
            disabled={isSubmitting}
          />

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

            <RevealableField
              id="securityAnswer"
              label="Answer"
              value={securityAnswer}
              onChange={setSecurityAnswer}
              revealed={showAnswer}
              onToggleReveal={() => setShowAnswer((prev) => !prev)}
              hideAriaLabel="Hide security answer"
              showAriaLabel="Show security answer"
              autoComplete="off"
              ariaDescribedBy="security-question-prompt"
              placeholder="Enter your answer"
              disabled={isSubmitting}
            />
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
