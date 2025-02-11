import Image from "next/image";
import { ImageRegistry, FeaturesData } from "@/constants";

/**
 * ServiceProvide component displays a section with an image,
 * a description of the marketplace, and a list of features.
 *
 * @returns JSX.Element representing the service provider section.
 */
export function ServiceProvide(): JSX.Element {
  return (
    <div className="bg-lightGray ">
    <div className="grid md:grid-cols-2 gap-6 items-center px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw] ">
      {/* Image Section */}
      <div
        className="flex justify-center h-[13rem] md:h-[18rem] xl:h-[25rem] 
      md:p-[1rem] 2xl:p-[3vw] 2xl:w-[45vw] 2xl:h-[30vw]"
      >
        <Image
          src={ImageRegistry.Shopping}
          alt="Shopping Customer"
          width={300}
          height={150}
          className="rounded-lg w-full"
        />
      </div>

      {/* Content Section */}
      <div className="m-[1rem]  ">
        <h2 className="text-[1.5rem] 2xl:text-[1.3vw] font-bold text-gray-900">
          How It All Began
        </h2>
        <p className="text-gray-600 mt-4 text-[1rem] 2xl:text-[1.2vw]">
          Founded in [Year], [Marketplace Name] started with the vision of
          creating a digital marketplace that caters to everyone...
        </p>

        {/* Features List */}
        <div className="grid md:grid-cols-2 gap-6 items-center mt-6">
          {FeaturesData.map((item) => (
            <div key={item.id} className="flex items-center space-x-2">
              <span className="text-3xl bg-white p-[0.7rem] 2xl:p-[1vw] rounded-full">{item.icon}</span>
              <div>
                <h3 className="text-[1rem] 2xl:text-[1.2vw] font-semibold">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-[0.8rem] 2xl:text-[1vw] ">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}
