import { Button } from "@/components";
import { reviews } from "@/constants/review";

import Image from "next/image";

export function Reviews() {
  return (
    <div className="w-full ">
      <div className="flex flex-col space-y-4">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4  "
          >
            {/* Avatar */}
            <Image
              src={review.image || ""}
              alt={review.name}
              width={48}
              height={48}
              className="rounded-full object-cover"
            />

            {/* Review Content */}
            <div className="flex-1">
              {/* Name & Date */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-semibold text-lg">{review.name}</h2>
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>

              {/* Rating Stars */}
              <div className="mt-1 flex items-center">
                {Array.from({ length: 5 }).map((_, starIndex) => {
                  const isFilled = starIndex < review.rating;
                  return (
                    <svg
                      key={starIndex}
                      className={`w-5 h-5 ${
                        isFilled ? "text-yellow-500" : "text-gray-300"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.944a1 1 0 00.95.69h4.146c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.286 3.945c.3.921-.755 1.688-1.54 1.118l-3.361-2.44a1 1 0 00-1.175 0l-3.361 2.44c-.784.57-1.84-.197-1.54-1.118l1.286-3.945a1 1 0 00-.364-1.118l-3.36-2.44c-.783-.57-.38-1.81.588-1.81h4.146a1 1 0 00.95-.69l1.286-3.944z" />
                    </svg>
                  );
                })}
              </div>

              {/* Review Text */}
              <p className="mt-2 text-gray-700">{review.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-6">
        <Button />
      </div>
    </div>
  );
}
