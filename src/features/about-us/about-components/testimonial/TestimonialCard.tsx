import Image from "next/image";

import { ITestimonialCardProps } from "@/constants";
import { Rating } from "@/components";
import { UnionsIcon } from "@/features/icons";
// import { GoldenStarIcon } from "@/features/icons";

/**
 * Displays a customer testimonial with name, designation, message, profile image, and rating.
 * Highlights the card when active.
 *
 * @param {ITestimonialCardProps} props.data - Testimonial details (name, designation, message, image, rating).
 * @param {boolean} props.isActive - Applies active styling when true.
 * @returns {JSX.Element} The testimonial card component.
 */
export function TestimonialCard({
  data,
  isActive,
}: {
  data: ITestimonialCardProps;
  isActive: boolean;
}) {
  const { name, review, image, rating } = data;
  return (
    <div
      className={`${
        isActive ? "scale-145 duration-300 " : null
      }cursor-pointer flex flex-col gap-4 2xl:gap-[1vw] p-6 2xl:p-[1.5vw] text-left w-full`}
    >
      <div className="flex flex-col justify-start gap-4 2xl:gap-[1vw]">
        <div className="flex justify-around items-center gap-4 2xl:gap-[1vw]">
        <div className="flex items-center gap-4 2xl:gap-[1vw]">
          <div className="w-16 h-16 2xl:w-[4vw] 2xl:h-[4vw]">
            <Image
              src={image}
              alt={name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 text-[1.1rem] 2xl:text-[1.2vw] 2xl:leading-[1.3vw]">
              {name}
            </h4>
            <div className="font-semibold text-gray-800 text-[1.1rem] 2xl:text-[1.2vw] 2xl:leading-[1.3vw]">
              <Rating rating={rating} />
            </div>
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <UnionsIcon />
        </div>
        </div>
        <p className="text-[1rem] 2xl:text-[1.2vw] text-primary text-wrap m-[1rem]">
          {review}
        </p>
      </div>
    </div>
  );
}
