import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";
type Size = "lg" | "md" | "sm";

type Common = {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = Common &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = Common & {
  href: string;
  disabled?: boolean;
};

const sizeClass: Record<Size, string> = {
  lg: "h-12 min-h-12 px-4 text-[16px] leading-5",
  md: "h-11 min-h-11 px-3 text-[14px] leading-5",
  sm: "h-11 min-h-11 px-3 text-[14px] leading-5",
};

function classes(variant: Variant, size: Size, disabled: boolean, className?: string) {
  return cn(
    "ui-transition inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-medium whitespace-nowrap",

    sizeClass[size],
    variant === "primary" &&
      "bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-hover)] active:bg-[var(--color-brand-pressed)]",
    variant === "secondary" &&
      "border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:bg-[var(--color-selection-soft)] active:bg-[var(--color-canvas)]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-selection)]",
    disabled &&
      "pointer-events-none border-[var(--color-border)] bg-[var(--color-disabled)] text-[var(--color-success)] hover:bg-[var(--color-disabled)]",
    className,
  );
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "primary",
    size = "md",
    loading = false,
    className,
    children,
  } = props;
  const disabled = Boolean(props.disabled) || loading;
  const content = loading ? (
    <>
      <span className="inline-block size-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" />
      <span>{children}</span>
    </>
  ) : (
    children
  );

  if ("href" in props && props.href) {
    if (disabled) {
      return (
        <span className={classes(variant, size, true, className)} aria-disabled>
          {content}
        </span>
      );
    }
    const external = props.href.startsWith("http");
    if (external) {
      return (
        <a
          href={props.href}
          data-cursor="Open"
          data-magnetic=""
          className={classes(variant, size, false, className)}
          target="_blank"
          rel="noreferrer"
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={props.href} data-cursor="Open" data-magnetic="" className={classes(variant, size, false, className)}>
        {content}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      type={buttonProps.type ?? "button"}
      data-cursor="Open"
      data-magnetic=""
      className={classes(variant, size, disabled, className)}
      disabled={disabled}
      aria-busy={loading || undefined}
      onClick={buttonProps.onClick}
    >
      {content}
    </button>
  );
}
