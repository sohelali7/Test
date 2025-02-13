import { Button, HeadingTitle, Rating } from "@/components";
import Image from "next/image";
import { service } from "@/constants/commercial-service";
import { RiShoppingBag3Fill } from "react-icons/ri";

/**
 * CommercialCleaningService Component
 * Renders a grid of commercial cleaning service packages with images, descriptions, and prices.
 */
export function CommercialCleaningService() {
  return (
    <div className="bg-gray-100 px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Heading Section */}
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Packages-"
          subtitle="Commercial Cleaning Services"
          products={false}
        />
      </div>

      {/* Service Packages Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {service.map((service) => (
          <div
            key={service.id}
            className="bg-white border border-gray overflow-hidden p-2 2xl:p-[0.5vw]"
          >
            {/* Service Image */}
            <Image
              src={service.image}
              alt={service.title}
              height={200}
              width={300}
              className="w-full object-contain"
            />

            {/* Service Details */}
            <div className="p-5">
              <h2 className="font-semibold text-[1rem] 2xl:text-[1.2vw] text-gray-800">
                {service.title}
              </h2>
              <p className="text-priceColor text-[1rem] 2xl:text-[0.9vw] text-wrap mt-2">
                {service.description}
              </p>

              {/* Price and Add to Cart Button */}
              <div className="flex flex-col lg:flex-row justify-between items-start">
                <div>
                  {/* Uncomment this line to include ratings */}
                  <p className="mb-1 flex self-start">
                    
                    <Rating rating={service.rating}  />
                  </p>
                  <p className="text-purple-600 text-[1rem] 2xl:text-[0.9vw] mt-2">
                    {service.price}
                  </p>
                </div>
                <div className="py-[1rem]">
                  <Button title="Add to cart" variant="teal"  leftIcon={<RiShoppingBag3Fill size={20} fill="#ffff" />}/>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
