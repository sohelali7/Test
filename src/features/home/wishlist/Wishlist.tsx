"use client";
import { Button, CommonHero, PaginationControls, Rating } from "@/components";
// import { ProductsData } from "@/constants";
import { ShoppingIcon, WishlistSidebar } from "@/features";
import Image from "next/image";
// import Link from "next/link";
import { useMemo, useState } from "react";
import { BiMenuAltRight } from "react-icons/bi";

import {
  ICreateWishListPayload,
  ICreateWishListResponse,
  useAddRemoveFavoriteMutation,
  useWishListQuery,
} from "@/services";
import { useRouter } from "next/navigation";

import { Eye } from "lucide-react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";

/**
 * Product component renders the product listing page
 * with filtering, sorting, and sidebar functionality.
 */
export function Wishlist() {
  const route = useRouter();
  const [page, setPage] = useState(1);
  const pageSize = 15;

  const handleProduct = (id: string) => {
    route.push(`/product/${id}`);
  };

  const handleFavouriteSuccessCallback = (data: ICreateWishListResponse) => {
    toast.success(data?.message);
  };

  const handleFavouriteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending, onCreateWishList } = useAddRemoveFavoriteMutation({
    onSuccessCallback: handleFavouriteSuccessCallback,
    onErrorCallback: handleFavouriteErrorCallback,
  });

  const toggleWishlist = (id: string, isFavorite: boolean) => {
    const body: ICreateWishListPayload = {
      productId: id,
      action: isFavorite ? "remove" : "add",
    };
    onCreateWishList(body);
    wishListRefetch();
  };
  // Fetch product listing data using custom hook
  const { isError, isLoading, data, wishListRefetch } = useWishListQuery();
  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // State to manage sidebar visibility
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // PaginationControls logic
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
  if (!shouldRenderFallback) {
    return (
      <p className="text-center text-[1rem] 2xl:text-[1vw] py-10 2xl:py-[2.5vw]">
        Loading or no data available...
      </p>
    );
  }

  return (
    <div>
      {/* Hero section with breadcrumbs */}
      <CommonHero breadcrumbs={breadcrumbs} />
      <div className="p-6 2xl:p-[1.5vw] relative">
        <div className="flex md:space-x-6">
          {/* Sidebar */}
          <div
            className={`flex h-full lg:h-auto lg:w-1/4 md:w-1/2 w-auto p-4 2xl:p-[1vw] lg:relative absolute top-0 left-0 bg-white rounded-lg 2xl:rounded-[0.5vw] duration-300 ${
              isSidebarOpen
                ? "translate-x-0"
                : "lg:translate-x-0 translate-x-[-100%]"
            } `}
          >
            <WishlistSidebar setIsSidebarOpen={setIsSidebarOpen} />
          </div>

          {/* Main product listing area */}
          <div className="flex flex-col w-full">
            <div className="flex md:flex-row flex-col gap-4 2xl:gap-[1vw] items-center justify-between w-full p-2 2xl:p-[0.5vw] space-x-4 sm:space-x-8 my-2 2xl:my-[0.5vw]">
              {/* Sorting Dropdown */}
              <div className="flex justify-between items-center space-x-3 w-full">
                {/* Sidebar Toggle Button for Mobile View */}
                <BiMenuAltRight
                  size={30}
                  className="cursor-pointer flex lg:hidden mt-5 2xl:mt-[1.25vw]"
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
                      className="text-sm 2xl:text-[0.875vw]"
                    >
                      Latest
                    </option>
                    <option
                      value="popular"
                      className="text-sm 2xl:text-[0.875vw]"
                    >
                      Popular
                    </option>
                    <option
                      value="price-asc"
                      className="text-sm 2xl:text-[0.875vw]"
                    >
                      Price: Low to High
                    </option>
                    <option
                      value="price-desc"
                      className="text-sm 2xl:text-[0.875vw]"
                    >
                      Price: High to Low
                    </option>
                  </select>
                </div>
              </div>

              {/* Display Results Count */}
              <div className="text-[0.9rem] 2xl:text-[0.9vw] font-medium text-gray-700 whitespace-nowrap">
                <span>{data?.length ?? 0} Results Found</span>
              </div>
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-2 gap-6 2xl:gap-[1vw]">
              {paginatedProducts?.map((item) => (
                <div
                  // href={`/product/${product.id}`}
                  key={item.id}
                  className=" relative border border-gray rounded-lg 2xl:rounded-[0.5vw] shadow-sm 
                  p-2 2xl:p-[0.5vw] 2xl:w-full md:w-full flex flex-col justify-center items-center "
                >
                  {/* Product Image */}
                  <div className="w-[200px] 2xl:w-[15vw] 2xl:h-[15vw]">
                    <Image
                      src={item?.product?.gallery[0]}
                      alt={""}
                      width={400}
                      height={400}
                      className="w-full h-auto object-cover rounded-lg 2xl:rounded-[0.5vw]"
                    />
                  </div>
                  <div className="absolute top-2 right-2 flex flex-col 
                  items-center gap-2">
                    <button
                      disabled={isPending}
                      onClick={() =>
                        toggleWishlist(item.product.id, item.product.isFavorite)
                      }
                      className="p-1 bg-white rounded-full shadow hover:scale-110 transition"
                    >
                      {item.product.isFavorite ? (
                        <AiFillHeart className="text-red-500 text-xl" />
                      ) : (
                        <AiOutlineHeart className="text-gray-500 text-xl" />
                      )}
                    </button>

                    <Button customeclass="p-1 bg-white rounded-full shadow hover:scale-110 transition">
                      <Eye
                        size={20}
                        className="text-gray-600"
                        onClick={() => handleProduct(item.id)}
                      />
                    </Button>
                  </div>

                  <div className="w-full">
                    <div className="flex justify-between items-end">
                      <div>
                        {/* Product Name */}
                        <h3 className="font-bold mt-2 2xl:mt-[0.5vw] text-[1rem] 2xl:text-[1.2vw]">
                          {item?.product?.name}
                        </h3>
                        {/* Product Rating */}
                        <Rating rating={Math.round(item?.product?.rating)} />
                        {/* Product Price Details */}
                        <div className="flex items-center gap-4 2xl:gap-[1vw]">
                          <p className="font-semibold text-purple-600 text-[1rem] 2xl:text-[1vw]">
                            {item?.product?.price}
                          </p>
                          <p className="line-through text-gray-500 text-[1rem] 2xl:text-[1vw]">
                            {item?.product?.finalPrice}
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
              ))}
            </div>
            {/* Reusable PaginationControls Component */}
            <PaginationControls
              page={page}
              setPage={setPage}
              totalPages={totalPages}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
