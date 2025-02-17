import { Rating } from "@/components";
import { reviews } from "@/constants/review";

import Image from "next/image";

export function Reviews() {
  return (
    <div className="w-full ">
      <div className="flex flex-col space-y-4">
        {reviews.map((review, index) => (
          <div key={index} className="flex flex-col items-start  ">
            {/* Avatar */}

            <div className="flex justify-between items-center flex-row w-full h-[5rem] py-[1rem] 2xl:py-[2.5vw]">
              <div className="flex justify-center items-center flex-row space-x-3">
                <div className="">
                  <Image
                    src={review.image || ""}
                    alt={review.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover 2xl:w-[4vw] "
                  />
                </div>

                {/* Name & Date */}

                <div className="flex flex-col">
                  <div>
                    <h2 className="font-semibold text-[1rem] 2xl:text-[1vw]">
                      {review.name}
                    </h2>
                  </div>
                  <div>
                    <Rating rating={review.rating} />
                  </div>
                </div>
              </div>

              <div>
                <span className="text-[1rem] 2xl:text-[1vw] text-gray-500">
                  {review.date}
                </span>
              </div>
            </div>

            {/* Review Text */}

            <p className="mt-2 text-[1rem] 2xl:text-[1.1vw] text-priceColor">
              {review.text}
            </p>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex mt-6">
        <p className="flex items-start justify-start text-[1rem] 2xl:text-[1.2vw] text-customLightPurple font-bold mb-5 bg-lightGray p-[0.8rem]">
          Load More
        </p>
      </div>
    </div>
  );
}
