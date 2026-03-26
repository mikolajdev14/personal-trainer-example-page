interface RatingStarsProps {
  rating: number;
}

export function RatingStars({ rating }: RatingStarsProps) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Ocena ${rating} na 5`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const isActive = index < rating;

        return (
          <span
            key={index}
            aria-hidden="true"
            className={
              isActive ? "text-amber-400" : "text-slate-300 dark:text-slate-600"
            }
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
