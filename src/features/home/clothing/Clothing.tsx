import Image from "next/image";
import { HeadingTitle, Rating } from "@/components";
import { ClothingItems, SingleElectronic } from "@/constants";

export function Clothing() {
  // Destructure properties from the highlighted product object
  const { name, season, discount, image } = SingleElectronic;

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section heading with title and subtitle */}
      <HeadingTitle
        title="Glam Up -"
        subtitle="The Ultimate Fashion"
        products={true}
      />
      {/* Main content area */}
      <div className="py-6">
        <div className="flex lg:flex-row flex-col">
          {/* Highlighted product card */}
          <div className="bg-purple-50 relative text-center w-full lg:w-[280px] lg:h-[400px] md:h-[300px] sm:h-[300px] h-[280px] 2xl:h-[20vw] 2xl:w-[16vw] flex flex-col items-center justify-center">
            <div className="absolute top-2 w-full flex flex-col items-center">
              <p className="font-semibold text-[1rem] 2xl:text-[1vw]">
                {season}
              </p>
              <h1 className="text-darkBlue font-bold my-2 text-[30px]">
                {name}
              </h1>
              <h1 className="text-darkBlue font-bold text-[1rem] 2xl:text-[1.2vw]">
                {discount}
              </h1>
            </div>
            <div className="relative w-full h-full flex items-end justify-center">
              <Image
                src={image}
                alt="Summer Sale"
                layout="intrinsic"
                width={240}
                height={280}
                className="rounded-lg object-cover max-w-full max-h-full 2xl:w-[15vw] 2xl:h-[14vw]"
              />
            </div>
          </div>
          {/* Clothing items list */}
          <div className="flex overflow-x-auto clothing-container gap-2">
            {ClothingItems.map((product) => (
              <div
                key={product.id}
                className="p-2 min-w-[300px] md:w-[200px] h-[400px] w-[350px] 2xl:h-[20vw] 2xl:w-[16vw] flex flex-col items-center"
              >
                <div className="relative w-full h-[250px] 2xl:h-[14vw] flex items-center justify-center">
                  <Image
                    src={product.image}
                    alt={product.name}
                    layout="intrinsic"
                    width={240}
                    height={250}
                    className="rounded-lg object-cover max-w-full max-h-full 2xl:w-[15vw] 2xl:h-[14vw]"
                  />
                </div>
                <h3 className="text-[1rem] 2xl:text-[1.2vw] font-bold mt-2 text-nowrap">
                  {product.name}
                </h3>
                <Rating rating={Math.round(product.rating)} />
                <div className="flex items-center gap-4">
                  <p className="text-[1rem] 2xl:text-[1.2vw] font-semibold text-purple-600">
                    {product.price}
                  </p>
                  <p className="text-[1rem] 2xl:text-[1.2vw] line-through text-gray-500">
                    {product.originalPrice}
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
