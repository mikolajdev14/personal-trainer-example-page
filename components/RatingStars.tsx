interface RatingStarsProps {
  rating: number;
}

function StarFilled({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={
        active
          ? "text-orange-500 dark:text-orange-400"
          : "text-stone-300 dark:text-stone-600"
      }
      aria-hidden="true"
      width={18}
      height={18}
    >
      <path
        fill="currentColor"
        d="m10 1.74 2.62 5.32 5.87.86-4.24 4.13 1 5.83L10 15.62 4.74 17.88l1-5.83L1.5 7.93l5.87-.85L10 1.74z"
      />
    </svg>
  );
}

export function RatingStars({ rating }: RatingStarsProps) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Ocena ${rating} na 5`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <StarFilled key={index} active={index < rating} />
      ))}
    </div>
  );
}
