"use client";

import { VariantProps } from "class-variance-authority";
import { toastVariants } from "./toast.variants";
import { cn } from "@/src/lib/cn";

export interface ToastItem {
  id: string;
  message: string;
  variant: NonNullable<VariantProps<typeof toastVariants>["variant"]>;
}

interface ToastProps extends ToastItem {
  onDismiss: (id: string) => void;
}

export function Toast({ id, message, variant, onDismiss }: ToastProps) {
  return (
    <div
      role="alert"
      className={cn(toastVariants({ variant }), "animate-in fade-in slide-in-from-top-2")}
    >
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button
        type="button"
        onClick={() => onDismiss(id)}
        className="text-sm opacity-60 transition-opacity hover:opacity-100"
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

interface ToastViewportProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
