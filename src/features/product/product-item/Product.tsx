"use client";
import { CommonHero, Rating } from "@/components";
import { ProductFilterSidebar } from "@/components/product-filter-sidebar/ProductFilterSidebar";
import { ProductsData } from "@/constants";
import { ShoppingIcon } from "@/features";
import Image from "next/image";
import { useState } from "react";
import { BiMenuAltRight } from "react-icons/bi";

export function Product() {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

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
              <div className="flex  justify-between items-center space-x-2 w-full">
                <BiMenuAltRight
                  size={24}
                  className="cursor-pointer flex lg:hidden"
                  onClick={toggleSidebar}
                />
                <div>
                  <label
                    htmlFor="sort"
                    className="text-sm font-medium text-gray-700"
                  >
                    Sort by:
                  </label>
                  <select
                    id="sort"
                    name="sort"
                    className="text-sm border rounded-md px-3 py-1 bg-white shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  >
                    <option value="latest">Latest</option>
                    <option value="popular">Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Results Count */}
              <div className="text-sm font-medium text-gray-700 whitespace-nowrap">
                <span>52 Results Found</span>
              </div>
            </div>

            {/* Products */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-2  gap-6 ">
              {ProductsData.map((product) => (
                <>
                  <div
                    key={product.id}
                    className="border border-gray rounded-lg shadow-sm p-2 md:w-full  lg:w-[290px] h-[300px] flex flex-col justify-between "
                  >
                    <div className="w-[200px] h-[100px] ">
                      {" "}
                      <Image
                        src={product.image}
                        alt={product.name}
                        className="w-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex justify-between items-end">
                      {" "}
                      <div>
                        {" "}
                        <h3 className="text-lg font-bold mt-2 text-[16px]">
                          {product.name}
                        </h3>
                        <Rating rating={Math.round(product.rating)} />
                        <div className="flex items-center gap-4">
                          <p className="text-lg font-semibold text-purple-600  text-[14px]">
                            {product.price}
                          </p>
                          <p className="text-sm line-through text-gray-500 text-[14px]">
                            {product.originalPrice}
                          </p>
                        </div>
                      </div>
                      <div className="rounded-full bg-skyBlue p-2">
                        <ShoppingIcon />
                      </div>
                    </div>
                  </div>
                </>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
