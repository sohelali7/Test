"use client";
import { CommonHero, Pagination, Rating } from "@/components";

import { ShoppingIcon } from "@/features";

import { useMemo, useState } from "react";
import { BiMenuAltRight } from "react-icons/bi";
import { ProductFilterSidebar } from "../components";
import { IProductFilter, useProductListingQuery } from "@/services";
import { useRouter } from "next/navigation";
// import Image from "next/image";

/**
 * Product component renders the product listing page
 * with filtering, sorting, and sidebar functionality.
 */
export function Product() {
  const route = useRouter();

  const [page, setPage] = useState(1);
  const pageSize = 15;

  const [allProductFilter, setAllProductFilter] = useState<IProductFilter[]>(
    []
  ); // Store filtered products
  const [isFilterActive, setIsFilterActive] = useState(false); // Control whether filter is active

  const handleProduct = (id: string) => {
    route.push(`/product/${id}`);
  };

  // Fetch product listing data using custom hook
  const { isError, isLoading, data } = useProductListingQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // State to manage sidebar visibility
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // Pagination logic
  const paginatedProducts = useMemo(() => {
    return data?.slice((page - 1) * pageSize, page * pageSize);
  }, [data, page]);

  const totalPages = Math.ceil((data?.length ?? 0) / pageSize);

  /**
   * Toggles the visibility of the product filter sidebar.
   */
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  // Breadcrumbs for navigation hierarchy
  const breadcrumbs = [
    { label: "Categories", href: "#" },
    { label: "Vegetables" },
  ];

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return (
    <div>
      {/* Hero section with breadcrumbs */}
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
            <ProductFilterSidebar
              setAllProductFilter={(filtered) => {
                setAllProductFilter(filtered);
                setIsFilterActive(true); // Set filter active
              }}
              setIsSidebarOpen={setIsSidebarOpen}
            />
          </div>

          {/* Main product listing area */}
          <div className="flex flex-col w-full">
            <div className="flex md:flex-row flex-col gap-4 items-center justify-between w-full px-2 py-2 space-x-4 sm:space-x-8 my-2">
              {/* Sorting Dropdown */}
              <div className="flex justify-between items-center space-x-3 w-full">
                {/* Sidebar Toggle Button for Mobile View */}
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
                    <option value="latest">Latest</option>
                    <option value="popular">Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Display Results Count */}
              <div className="text-[0.9rem] 2xl:text-[0.9vw] font-medium text-gray-700 whitespace-nowrap">
                <span>
                  {isFilterActive ? allProductFilter.length : data?.length ?? 0}{" "}
                  Results Found
                </span>
              </div>
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-2 gap-6">
              {(isFilterActive ? allProductFilter : paginatedProducts)?.map(
                (product) => (
                  <div
                    onClick={() => handleProduct(product.id)}
                    // href={`/product/${product.id}`}
                    key={product.id}
                    className="border border-gray rounded-lg shadow-sm p-2 2xl:w-full md:w-full flex flex-col justify-center items-center "
                  >
                    <div className="w-[200px] h-[200px] relative rounded-lg overflow-hidden">
                      {/* <Image
                          src={product.gallery[0]}
                          alt={product.name || "Product Image"}
                          layout="fill"
                          objectFit="cover"
                          className="rounded-lg"
                          priority={true}
                        /> */}
                      {/* {product.gallery?.[0] && (
                        
                      )} */}
                    </div>
                    <div className="w-full">
                      <div className="flex justify-between items-end">
                        <div>
                          {/* Product Name */}
                          <h3 className="font-bold mt-2 text-[1rem] 2xl:text-[1.2vw]">
                            {product.name}
                          </h3>
                          {/* Product Rating */}
                          <Rating rating={Math.round(product.rating)} />
                          {/* Product Price Details */}
                          <div className="flex items-center gap-4 2xl:gap-5">
                            <p className="font-semibold text-purple-600 text-[1rem] 2xl:text-[1.2vw]">
                              {product.price}
                            </p>
                            <p className="line-through text-gray-500 text-[1rem] 2xl:text-[1vw]">
                              {product.originalPrice}
                            </p>
                          </div>
                        </div>
                        {/* Add to Cart Button */}
                        <div className="rounded-full bg-skyBlue p-2">
                          <ShoppingIcon customSize=" w-[2rem] h-[2rem] 2xl:w-[3vw] 2xl:h-[3vw]" />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Reusable Pagination Component - shown only if filter is not active */}
            {!isFilterActive && (
              <Pagination
                page={page}
                setPage={setPage}
                totalPages={totalPages}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
