import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type FieldState = {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
};

const fieldClass =
  "ui-transition w-full rounded-[var(--radius-field)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-[11px] text-[14px] font-medium leading-5 text-[var(--color-ink)] placeholder:text-[var(--color-muted-text)] hover:border-[var(--color-focus)] focus:border-[1.5px] focus:border-[var(--canvas-selection)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] disabled:bg-[var(--color-paper)] disabled:text-[var(--color-muted-text)]";

export function TextField({
  label,
  hint,
  error,
  className,
  id,
  disabled,
  ...props
}: FieldState & InputHTMLAttributes<HTMLInputElement>) {
  const fieldId = id ?? props.name ?? label;
  const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined;

  return (
    <label className={cn("flex w-full flex-col gap-1.5", className)} htmlFor={fieldId}>
      <span
        className={cn(
          "text-[12px] leading-[18px]",
          disabled ? "text-[var(--color-muted-text)]" : "text-[var(--color-ink)]",
        )}
      >
        {label}
      </span>
      <input
        id={fieldId}
        disabled={disabled}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={cn(
          fieldClass,
          "h-[43px]",
          error && "border-[1.5px] border-[var(--canvas-comment)]",
        )}
        {...props}
      />
      {error ? (
        <span
          id={`${fieldId}-error`}
          className="text-[12px] leading-[18px] text-[var(--color-ink)]"
        >
          {error}
        </span>
      ) : hint ? (
        <span
          id={`${fieldId}-hint`}
          className="text-[12px] leading-[18px] text-[var(--color-muted-text)]"
        >
          {hint}
        </span>
      ) : null}
    </label>
  );
}

export function TextArea({
  label,
  hint,
  error,
  className,
  id,
  disabled,
  ...props
}: FieldState & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const fieldId = id ?? props.name ?? label;
  return (
    <label className={cn("flex w-full flex-col gap-1.5", className)} htmlFor={fieldId}>
      <span
        className={cn(
          "text-[12px] leading-[18px]",
          disabled ? "text-[var(--color-muted-text)]" : "text-[var(--color-ink)]",
        )}
      >
        {label}
      </span>
      <textarea
        id={fieldId}
        disabled={disabled}
        aria-invalid={Boolean(error) || undefined}
        className={cn(
          fieldClass,
          "min-h-[120px] py-2.5",
          error && "border-[1.5px] border-[var(--canvas-comment)]",
        )}
        {...props}
      />
      {error ? (
        <span className="text-[12px] leading-[18px] text-[var(--color-ink)]">
          {error}
        </span>
      ) : hint ? (
        <span className="text-[12px] leading-[18px] text-[var(--color-muted-text)]">
          {hint}
        </span>
      ) : null}
    </label>
  );
}
