import Link from "next/link";
import { cn } from "@/lib/utils";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "inverse";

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

/*
  Contrast, both modes:
  primary  volt fill  + near-black label  (~15:1)
  outline  page ground + full-strength fg label, hairline-strong border
  inverse  fg fill    + page-ground label (~15:1)
*/
const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-ink hover:brightness-[1.08] active:brightness-100",
  outline:
    "border border-hairline-strong text-fg hover:bg-fg hover:text-ink hover:border-fg",
  inverse: "bg-fg text-ink hover:opacity-90",
};

/* Shape lock: no radius. Labels never wrap. */
const commonClasses =
  "group/btn inline-flex min-h-[3rem] w-fit max-w-full items-center justify-center gap-3 whitespace-nowrap px-6 py-3 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] transition-[background-color,color,border-color,filter,transform] duration-300 ease-out active:translate-y-px disabled:cursor-not-allowed disabled:opacity-55 disabled:active:translate-y-0 motion-reduce:transition-none sm:text-xs";

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const className = cn(commonClasses, variants[variant], props.className);

  if ("href" in props) {
    const shared = {
      className,
      "aria-label": props.ariaLabel,
      onClick: props.onClick,
    };

    if (props.href.startsWith("#")) {
      return (
        <a href={props.href} {...shared}>
          {props.children}
        </a>
      );
    }

    return (
      <Link href={props.href} {...shared}>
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
