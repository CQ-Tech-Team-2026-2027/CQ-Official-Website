"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { CommuniqueLogo } from "@/components/brand/CommuniqueLogo";
import { RotatingBorderLight } from "@/components/effects/RotatingBorderLight";
import {
  FormFeedbackBanner,
  type FormFeedback,
} from "@/components/shared/FormFeedbackBanner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { LoginFormProps } from "../types";

const ADMIN_EMAIL = "cqiitkgp@gmail.com";

const DEFAULT_SECURITY_QUESTION =
  "What is your designated admin verification phrase?";

const FIELD_INPUT_CLASS =
  "h-9 border-white/12 bg-zinc-900/80 px-3 text-white placeholder:text-zinc-500 focus-visible:border-[#61dca3] focus-visible:ring-[#61dca3]/25";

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
          {revealed ? "Hide" : "Show"}
        </button>
      </div>
      <Input
        id={id}
        name={id}
        type={revealed ? "text" : "password"}
        autoComplete={autoComplete}
        aria-describedby={ariaDescribedBy}
        required
        disabled={disabled}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={FIELD_INPUT_CLASS}
      />
    </div>
  );
}

export function LoginForm({
  securityQuestion = DEFAULT_SECURITY_QUESTION,
  onAuthenticate,
}: LoginFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const trimmedAnswer = securityAnswer.trim();

    if (!password || !trimmedAnswer) {
      setFeedback({
        kind: "error",
        text: "Complete password and the security answer.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      if (onAuthenticate) {
        await onAuthenticate({
          email: ADMIN_EMAIL,
          password,
          securityAnswer: trimmedAnswer,
        });
        return;
      }

      const { error } = await authClient.signIn.email(
        {
          email: ADMIN_EMAIL,
          password,
        },
        {
          headers: {
            "x-security-answer": trimmedAnswer,
          },
        },
      );

      if (error) {
        const message =
          error.status === 401
            ? "Invalid password or security verification answer."
            : error.message || "Authentication failed.";
        setFeedback({ kind: "error", text: message });
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Authentication failed.";
      setFeedback({ kind: "error", text: message });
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
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-label="Administrator email"
            readOnly
            tabIndex={-1}
            value={ADMIN_EMAIL}
            className={`${FIELD_INPUT_CLASS} cursor-default text-zinc-300 focus-visible:border-white/12 focus-visible:ring-0`}
          />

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

          <FormFeedbackBanner feedback={feedback} />
        </CardContent>

        <CardFooter className="mt-4 flex-col gap-2 border-t-0 bg-transparent pt-0">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="h-10 w-full cursor-pointer bg-[#61dca3] font-semibold tracking-wide text-zinc-950 shadow-[0_8px_24px_-6px_rgba(97,220,163,0.45)] transition-all hover:bg-[#52c992] focus-visible:ring-[#61dca3]/40"
          >
            {isSubmitting ? "Verifying..." : "Login"}
          </Button>
          <p className="text-center text-[11px] text-zinc-500">
            Authorized CQ IIT Kharagpur administrators only.
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
