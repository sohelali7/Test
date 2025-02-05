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
    <section className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-40 py-[4rem]">
      <div className="grid md:grid-cols-2 gap-6 items-center">
        {/* Text Content Section */}
        <div>
          <h2 className="text-[1.1rem] 2xl:text-[1.5vw] font-bold text-gray-900">
            100% Trusted Organic Food Store
          </h2>
          <ul className="text-gray-600 mt-4 text-[1rem] 2xl:text-[1.3vw]">
            {ChooseUsData.map((feature, index) => (
              <li key={index} className="flex items-center gap-4">
                <span className="mr-2 font-semibold 2xl:leading-[2vw] text-customLightPurple" ><TfiArrowCircleRight/></span>
                <span className="text-[1.1rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]  " >{feature.description}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Image Section */}
        <div className="flex justify-center">
          <Image
            src={ImageRegistry.ChooseUs}
            alt="Organic Farm"
            width={400}
            height={250}
            className="rounded-lg w-full h-full"
          />
        </div>
      </div>
    </section>
  );
}
