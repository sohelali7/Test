"use client";
import { HeadingTitle } from "@/components";
import { useElectronicRangeQuery } from "@/services";
import Image from "next/image";
import { useRouter } from "next/navigation";

/**
 * Electronics Component
 *
 * This component fetches and displays a range of electronic products.
 * It includes a highlighted product and additional product listings in a grid layout.
 *
 * Features:
 * - Displays a featured electronic product with name and category.
 * - Lists additional electronic products in a structured grid.
 * - Uses `useElectronicRangeQuery` to fetch product data.
 * - Handles loading and error states gracefully.
 */
export function Electronics() {
  const router = useRouter();
  const { isError, isLoading, data } = useElectronicRangeQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading Product...</div>;
  }
  //   //function for navigate more product page
  const handleMoreProduct = () => {
    router.push("/product");
  };
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section Heading */}
      <HeadingTitle
        title="Gadget Heaven -"
        subtitle="Explore Our Electronics Range"
        products={true}
        onClick={handleMoreProduct}
      />
      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Highlighted Product */}

        <div className="border rounded-lg bg-lightMistGray shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
          <div className="p-4 md:w-[500px] w-full h-full md:h-[500px] xl:w-[36rem] xl:h-[34rem] 2xl:w-[30vw] 2xl:h-[30vw]">
            <Image
              src={data[0].gallery[0]} // Add image in backend data base
              alt={data[0].name}
              width={150}
              height={150}
              className="object-fit bg-center w-full h-full"
            />
          </div>
          <div className="p-4 flex ">
            <h2 className="text-[1rem] 2xl:text-[1.2vw] font-bold pr-4">
              {data[0].name}
            </h2>
            <a
              // href={`/${ElectronicProducts[0].category.toLowerCase()}`}
              className="text-customLightPurple hover:underline underline underline-offset-4 text-[1rem] 2xl:text-[1.2vw]"
            >
              {data[0].category} →
            </a>
          </div>
        </div>

        {/* Additional Products Grid */}

        <div className="grid grid-rows-2 gap-4">
          {data.slice(0, 2).map((product) => (
            <div
              key={product.id}
              className="border bg-lightMistGray rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 
      flex flex-col md:flex-row-reverse md:items-end md:justify-center gap-8 py-2 "
            >
              {/* Image (Centered on Mobile) */}
              <div className="w-[15rem] h-[10rem] lg:w-[20rem] lg:h-[15rem] 2xl:w-[20vw] 2xl:h-[15vw] my-4 mx-auto md:mx-0">
                <Image
                  src={product?.gallery[0]}
                  alt={product.name}
                  width={150}
                  height={150}
                  className="object-contain bg-center w-full h-full"
                />
              </div>

              {/* Name & Category (Start from Left) */}
              <div className="p-2 flex text-start md:text-left">
                <h2 className="text-[1rem] 2xl:text-[1.2vw] font-bold text-nowrap pr-4">
                  {product.name}
                </h2>
                <a
                  // href={`/${product.category.toLowerCase()}`}
                  className="text-customLightPurple hover:underline underline underline-offset-4 text-[1rem] 2xl:text-[1.2vw]"
                >
                  {product.category} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
