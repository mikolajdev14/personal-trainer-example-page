interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <header className={alignment}>
      {eyebrow ? (
        <p className="mb-3 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-orange-900/95 sm:mb-4 sm:gap-x-3 sm:text-[0.72rem] sm:tracking-[0.24em] dark:text-orange-400/95">
          <span
            aria-hidden="true"
            className="h-px w-6 shrink-0 bg-gradient-to-r from-transparent via-orange-600/85 to-transparent dark:via-orange-400/65 sm:w-10"
          />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="section-title text-balance">{title}</h2>
      {description ? (
        <p className="section-subtitle">{description}</p>
      ) : null}
    </header>
  );
}
