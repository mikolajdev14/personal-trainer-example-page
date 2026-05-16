import Link from "next/link";
import { cn } from "@/lib/utils";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

interface NativeButtonProps extends BaseProps {
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

type ButtonProps = LinkButtonProps | NativeButtonProps;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-stone-900 text-white shadow-lift hover:-translate-y-0.5 hover:bg-stone-800 focus-visible:ring-orange-400/40 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white",
  secondary:
    "bg-orange-700 text-white shadow-lift hover:-translate-y-0.5 hover:bg-orange-600 focus-visible:ring-orange-300/50 dark:bg-orange-600 dark:hover:bg-orange-500",
  outline:
    "border border-stone-300/90 bg-white/90 text-stone-900 shadow-sm backdrop-blur-sm hover:-translate-y-0.5 hover:border-stone-400 hover:bg-white focus-visible:ring-stone-400/30 dark:border-stone-600 dark:bg-stone-900/80 dark:text-stone-100 dark:hover:border-stone-500 dark:hover:bg-stone-900",
};

const commonClasses =
  "inline-flex min-h-[2.75rem] w-fit max-w-full items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold tracking-tight transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:min-h-0 sm:px-5 sm:py-3 sm:text-sm dark:focus-visible:ring-offset-stone-950";

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const className = cn(commonClasses, variants[variant], props.className);

  if ("href" in props) {
    if (props.href.startsWith("#")) {
      return (
        <a
          href={props.href}
          className={className}
          aria-label={props.ariaLabel}
          onClick={props.onClick}
        >
          {props.children}
        </a>
      );
    }

    return (
      <Link
        href={props.href}
        className={className}
        aria-label={props.ariaLabel}
        onClick={props.onClick}
      >
        {props.children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
      className={className}
    >
      {props.children}
    </button>
  );
}
