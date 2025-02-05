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
    <section className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-40 py-8">
      <div className="grid md:grid-cols-2 gap-6 items-center">
        
        {/* Text Content Section */}
        <div>
          <h2 className="text-[1.1rem] 2xl:text-[1.5vw] font-bold text-gray-900">
            100% Trusted Organic Food Store
          </h2>
          <p className="text-gray-600 mt-4 text-[1rem] 2xl:text-[1.2vw]">
            Morbi porttitor ligula in nunc varius sagittis. Proin dui nisi,
            laoreet ut tempor ac, cursus vitae eros. Cras quis ultricies elit.
            Proin ac lectus arcu. Maecenas aliquet vel tellus at accumsan. Donec
            a eros non massa vulputate ornare. Vivamus ornare commodo ante, at
            commodo felis congue vitae.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex justify-center p-[3rem] 2xl:p-[3vw]">
          <Image
            src={ImageRegistry.FoodStore}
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
