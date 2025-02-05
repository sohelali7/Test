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
    <div className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-40 py-[4rem]">
      <div className="grid md:grid-cols-2 gap-6 items-center bg-[#F5F5F5] ">
        {/* Image Section */}
        <div className="flex justify-center p-[3rem] 2xl:p-[3vw]">
          <Image
            src={ImageRegistry.Shopping}
            alt="Shopping Customer"
            width={300}
            height={150}
            className="rounded-lg w-full"
          />
        </div>

        {/* Content Section */}
        <div>
          <h2 className="text-[1.5rem] 2xl:text-[1.2vw] font-bold text-gray-900">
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
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h3 className="text-[1rem] 2xl:text-[1.2vw] font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-[0.8rem] 2xl:text-[1vw] ">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
