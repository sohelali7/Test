"use client";
import { CommonHero, Rating } from "@/components";
// import { ProductsData } from "@/constants";
import { ShoppingIcon } from "@/features";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BiMenuAltRight } from "react-icons/bi";
import { ProductFilterSidebar } from "../components";
import { useProductListingQuery } from "@/services";

export function Product() {

const { isError, isLoading, data } = useProductListingQuery();
        const hasNoData = !data || data.length === 0;
        const shouldRenderFallback = isLoading || isError || hasNoData;
        console.log(shouldRenderFallback);
  
  //state for toggle the visibility of the sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  //function for toggle the visibility of the sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const breadcrumbs = [
    { label: "Categories", href: "#" },
    { label: "Vegetables" },
  ];

  return (
    <div>
      <CommonHero breadcrumbs={breadcrumbs} />
      <div className="p-6 relative">
        <div className="flex md:space-x-6">
          {/* Sidebar */}
          <div
            className={`flex h-full lg:h-auto lg:w-1/4 md:w-1/2 w-auto p-4 lg:relative absolute top-0 left-0 bg-white rounded-lg duration-300 ${
              isSidebarOpen
                ? "translate-x-0"
                : "lg:translate-x-0 translate-x-[-100%]"
            } `}
          >
            <ProductFilterSidebar setIsSidebarOpen={setIsSidebarOpen} />
          </div>

          <div className="flex flex-col w-full">
            <div className="flex md:flex-row flex-col gap-4 items-center justify-between w-full px-2 py-2 space-x-4 sm:space-x-8 my-2">
              {/* Sort By Section */}
              <div className="flex justify-between items-center space-x-3 w-full">
                <BiMenuAltRight
                  size={30}
                  className="cursor-pointer flex lg:hidden mt-5"
                  onClick={toggleSidebar}
                />
                <div className="md:space-x-2">
                  <label
                    htmlFor="sort"
                    className="text-[1rem] 2xl:text-[1vw] text-gray-700"
                  >
                    Sort by:
                  </label>
                  <select
                    id="sort"
                    name="sort"
                    className="text-[0.9rem] 2xl:text-[1vw] border rounded-md px-3 py-1 bg-white shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  >
                    <option
                      value="latest"
                      className="text-[0.9rem] 2xl:text-[0.8rem]"
                    >
                      Latest
                    </option>
                    <option
                      value="popular"
                      className="text-[0.9rem] 2xl:text-[0.8rem]"
                    >
                      Popular
                    </option>
                    <option
                      value="price-asc"
                      className="text-[0.9rem] 2xl:text-[0.8rem]"
                    >
                      Price: Low to High
                    </option>
                    <option
                      value="price-desc"
                      className="text-[0.9rem] 2xl:text-[0.8rem]"
                    >
                      Price: High to Low
                    </option>
                  </select>
                </div>
              </div>

              {/* Results Count */}
              <div className="text-[0.9rem] 2xl:text-[0.9vw] font-medium text-gray-700 whitespace-nowrap">
                <span>52 Results Found</span>
              </div>
            </div>

            {/* Products */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-2 gap-6">
              {data?.map((product) => (
                <Link
                  href={`/product/${product.slug}`}
                  key={product.id}
                  className="border border-gray rounded-lg shadow-sm p-2 2xl:w-full md:w-full flex flex-col justify-center items-center "
                >
                  <div className="w-[200px] 2xl:w-[15vw] 2xl:h-[15vw]">
                    {" "}
                    <Image
                      src={product.gallery[0]}
                      alt={product.name}
                      className="w-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="w-full">
                    <div className="flex justify-between items-end">
                      <div>
                        {" "}
                        <h3 className="font-bold mt-2 text-[1rem] 2xl:text-[1.2vw]">
                          {product.name}
                        </h3>
                        <Rating rating={Math.round(product.rating)} />
                        <div className="flex items-center gap-4 2xl:gap-5">
                          <p className="font-semibold text-purple-600 text-[1rem] 2xl:text-[1.2vw]">
                            {product.price}
                          </p>
                          <p className="line-through text-gray-500 text-[1rem] 2xl:text-[1vw]">
                            {product.originalPrice}
                          </p>
                        </div>
                      </div>
                      <div className="rounded-full bg-skyBlue p-2">
                        <ShoppingIcon customSize=" w-[2rem] h-[2rem] 2xl:w-[3vw] 2xl:h-[3vw]" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
