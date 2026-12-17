const StarRating = ({ count = 5 }) => (
  <div className="flex text-amber-400">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} className="w-5 h-5 2xl:w-6 2xl:h-6 fill-current" viewBox="0 0 20 20">
        <path d="M10 1l2.39 4.84 5.35.78-3.87 3.77.91 5.32L10 13.27l-4.78 2.51.91-5.32L2.26 6.62l5.35-.78z" />
      </svg>
    ))}
  </div>
);

export default StarRating