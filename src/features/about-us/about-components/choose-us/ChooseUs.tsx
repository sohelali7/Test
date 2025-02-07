import Image from "next/image";
import { ImageRegistry } from "@/constants";
import { TfiArrowCircleRight } from "react-icons/tfi";
import { ChooseUsData } from "@/constants";

/**
 * FoodStore component displays an informational section about an organic food store.
 * It includes a title, description, and an image.
 *
 * @returns JSX.Element representing the FoodStore section.
 */
export function ChooseUs(): JSX.Element {
  return (
    
    <div className="grid md:grid-cols-2 gap-6 items-center py-[2rem]">
      {/* Text Content Section */}
      <div>
        <h2 className="text-[1.1rem] 2xl:text-[1.5vw] font-bold text-gray-900">
          100% Trusted Organic Food Store
        </h2>
        <ul className="text-gray-600 mt-4 text-[1rem] 2xl:text-[1.3vw]">
          {ChooseUsData.map((feature, index) => (
            <li key={index} className="flex items-center gap-4">
              <span className="mr-2 font-semibold 2xl:leading-[2vw] text-customLightPurple">
                <TfiArrowCircleRight className=" w-5 h-5 2xl:w-[2vw] 2xl:h-[2vw]" />
              </span>
              <span className="text-[1.1rem] 2xl:text-[1.5vw] py-[0.7rem]">
                {feature.description}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Image Section */}
      <div className="flex justify-center h-[13rem] md:h-[18rem] xl:h-[25rem] md:p-[1rem] 2xl:p-[3vw] 2xl:w-[45vw] 2xl:h-[30vw]">
        <Image
          src={ImageRegistry.ChooseUs}
          alt="Shopping Customer"
          width={300}
          height={150}
          className="rounded-lg w-full"
        />
      </div>
    </div>
  );
}
