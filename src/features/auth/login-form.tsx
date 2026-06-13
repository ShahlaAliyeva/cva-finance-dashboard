"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button/button";
import { Input } from "@/src/components/ui/input/input";
import { FormField } from "@/src/components/ui/form/form";
import { FormLabel } from "@/src/components/ui/form/form-label";
import { FormControl } from "@/src/components/ui/form/form-control";
import { FormMessage } from "@/src/components/ui/form/form-message";
import { useToast } from "@/src/components/ui/toast/toast-provider";
import { login } from "@/src/lib/api";
import { setSession } from "@/src/lib/auth";

interface FormErrors {
  email?: string;
  password?: string;
}

function getLoginErrors(
  email: string,
  password: string,
  hasAttemptedSubmit: boolean
): FormErrors {
  const errors: FormErrors = {};
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    if (hasAttemptedSubmit) errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Enter a valid email address.";
  }

  if (!password) {
    if (hasAttemptedSubmit) errors.password = "Password is required.";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = getLoginErrors(email, password, hasAttemptedSubmit);
  const hasValidationErrors = Boolean(errors.email || errors.password);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setHasAttemptedSubmit(true);

    const validationErrors = getLoginErrors(email, password, true);
    if (validationErrors.email || validationErrors.password) return;

    setIsSubmitting(true);

    try {
      const session = await login({ email: email.trim(), password });
      setSession(session);
      toast({ message: "Login successful!", variant: "success" });
      router.push("/dashboard");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong.";

      toast({ message, variant: "error" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-card border border-border/30 shadow-md rounded-lg p-8 w-full max-w-md space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold text-foreground">Sign in</h1>
        <p className="text-sm text-foreground/60">
          Use admin@example.com / password123
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormField error={errors.email}>
          <FormLabel htmlFor="email">Email</FormLabel>
          <FormControl>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={isSubmitting}
            />
          </FormControl>
          <FormMessage />
        </FormField>

        <FormField error={errors.password}>
          <FormLabel htmlFor="password">Password</FormLabel>
          <FormControl>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              disabled={isSubmitting}
            />
          </FormControl>
          <FormMessage />
        </FormField>

        <Button
          type="submit"
          className="w-full"
          disabled={isSubmitting || hasValidationErrors}
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
