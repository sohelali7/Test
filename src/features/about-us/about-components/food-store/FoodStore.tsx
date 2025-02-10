import Image from "next/image";
import { ImageRegistry } from "@/constants";

/**
 * FoodStore component displays an informational section about an organic food store.
 * It includes a title, description, and an image.
 *
 * @returns JSX.Element representing the FoodStore section.
 */
export function FoodStore(): JSX.Element {
  return (
    <div className="grid md:grid-cols-2 gap-6 items-center py-[2rem] ">
      {/* Text Content Section */}
      <div>
        <h2 className="text-[1.8rem] lg:text-[2.5rem] 2xl:text-[1.5vw] font-bold text-gray-900">
          100% Trusted Organic Food Store
        </h2>
        <p className="text-gray-600 mt-4 text-[1rem] lg:text-[1.3rem] 2xl:text-[1.2vw] 2xl:leading-[2vw]">
          Morbi porttitor ligula in nunc varius sagittis. Proin dui nisi,
          laoreet ut tempor ac, cursus vitae eros. Cras quis ultricies elit.
          Proin ac lectus arcu. Maecenas aliquet vel tellus at accumsan. Donec a
          eros non massa vulputate ornare. Vivamus ornare commodo ante, at
          commodo felis congue vitae.
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center h-[13rem] md:h-[18rem] xl:h-[25rem] md:p-[1rem] 2xl:p-[3vw] 2xl:w-[45vw] 2xl:h-[30vw] ">
        <Image
          src={ImageRegistry.FoodStore}
          alt="Shopping Customer"
          width={300}
          height={150}
          className="rounded-lg w-full"
        />
      </div>
    </div>
  );
}
