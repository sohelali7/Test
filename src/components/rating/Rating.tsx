export const Rating = ({ rating }: { rating: number  }) => {
   
    return (
      <div className="mt-1 flex items-center">
        {Array.from({ length: 5 }).map((_, starIndex) => {
          const isFilled = starIndex < rating;
          return (
            <svg
              key={starIndex}
              className={`w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.5vw] ${
                isFilled ? "text-yellow-500" : "text-lightGray"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.944a1 1 0 00.95.69h4.146c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.286 3.945c.3.921-.755 1.688-1.54 1.118l-3.361-2.44a1 1 0 00-1.175 0l-3.361 2.44c-.784.57-1.84-.197-1.54-1.118l1.286-3.945a1 1 0 00-.364-1.118l-3.36-2.44c-.783-.57-.38-1.81.588-1.81h4.146a1 1 0 00.95-.69l1.286-3.944z" />
            </svg>
          );
        })}
      </div>
    );
  };
