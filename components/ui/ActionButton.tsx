import type { ButtonHTMLAttributes, ReactNode } from "react";
import TransitionLink from "@/components/motion/TransitionLink";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "solid" | "outline";
}

const iconMotionClasses =
  "[&_svg]:transition-transform [&_svg]:duration-500 [&_svg]:ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:[&_svg]:translate-x-0.5 [@media(hover:hover)]:group-hover:[&_svg]:-translate-y-0.5 group-focus-visible:[&_svg]:translate-x-0.5 group-focus-visible:[&_svg]:-translate-y-0.5 motion-reduce:[&_svg]:transition-none";

const boxBaseClasses =
  "group relative inline-flex min-h-[48px] cursor-pointer items-center justify-center overflow-hidden border border-foreground text-[11px] tracking-[0.2em] uppercase font-medium transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none motion-reduce:active:scale-100";

const clipOverlayClasses =
  "pointer-events-none absolute inset-0 z-10 hidden [@media(hover:hover)]:inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[clip-path:inset(0%_0_0_0)] group-focus-visible:[clip-path:inset(0%_0_0_0)] group-disabled:hidden motion-reduce:transition-none";

export function ActionButton({
  children,
  variant = "solid",
  className = "",
  ...rest
}: ActionButtonProps) {
  const baseTone =
    variant === "solid"
      ? "bg-foreground text-background"
      : "bg-transparent text-foreground";

  const overlayTone =
    variant === "solid"
      ? "bg-background text-foreground"
      : "bg-foreground text-background";

  return (
    <button
      className={`${boxBaseClasses} ${baseTone} ${className}`}
      {...rest}
    >
      <span
        className={`relative z-0 inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 ${iconMotionClasses}`}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`${clipOverlayClasses} ${overlayTone} ${iconMotionClasses}`}
      >
        {children}
      </span>
    </button>
  );
}

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "underline";
  external?: boolean;
  className?: string;
}

export function ActionLink({
  href,
  children,
  variant = "underline",
  external = false,
  className = "",
}: ActionLinkProps) {
  if (variant === "underline") {
    const underlineClasses = `editorial-link text-foreground ${className}`;

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={underlineClasses}
        >
          {children}
        </a>
      );
    }

    return (
      <TransitionLink href={href} className={underlineClasses}>
        {children}
      </TransitionLink>
    );
  }

  const baseTone =
    variant === "solid"
      ? "bg-foreground text-background"
      : "bg-transparent text-foreground";

  const overlayTone =
    variant === "solid"
      ? "bg-background text-foreground"
      : "bg-foreground text-background";

  const content = (
    <>
      <span
        className={`relative z-0 inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 ${iconMotionClasses}`}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`${clipOverlayClasses} ${overlayTone} ${iconMotionClasses}`}
      >
        {children}
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${boxBaseClasses} ${baseTone} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <TransitionLink href={href} className={`${boxBaseClasses} ${baseTone} ${className}`}>
      {content}
    </TransitionLink>
  );
}
