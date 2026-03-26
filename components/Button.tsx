import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
}

interface NativeButtonProps extends BaseProps {
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

type ButtonProps = LinkButtonProps | NativeButtonProps;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 focus-visible:ring-emerald-300",
  secondary:
    "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-400 focus-visible:ring-indigo-300",
  outline:
    "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 focus-visible:ring-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800",
};

const commonClasses =
  "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:cursor-not-allowed disabled:opacity-60";

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const className = cn(commonClasses, variants[variant], props.className);

  if ("href" in props) {
    if (props.href.startsWith("#")) {
      return (
        <a href={props.href} className={className} aria-label={props.ariaLabel}>
          {props.children}
        </a>
      );
    }

    return (
      <Link
        href={props.href}
        className={className}
        aria-label={props.ariaLabel}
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
