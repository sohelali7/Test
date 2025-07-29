"use client";

import { CommonHero, PaginationControls, Rating } from "@/components";

import Image from "next/image";
import { useMemo, useState } from "react";
import { BiMenuAltRight } from "react-icons/bi";
import {
  ICreateWishListPayload,
  ICreateWishListResponse,
  IWishListGetResponseData,
  useAddRemoveFavoriteMutation,
  useWishListQuery,
} from "@/services";
import { useRouter } from "next/navigation";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { Eye } from "lucide-react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { WishlistSidebar } from "./component";

export function Wishlist() {
  const route = useRouter();
  const [allProductFilter, setAllProductFilter] = useState<
    IWishListGetResponseData[]
  >([]);
  const [isFilterActive, setIsFilterActive] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [sortOption, setSortOption] = useState("latest");
  const [page, setPage] = useState(1);
  const pageSize = 15;

  const { isError, isLoading, data, wishListRefetch } = useWishListQuery();
  const hasNoData = !data;

  const filteredProducts = useMemo(() => {
    return isFilterActive ? allProductFilter : data ?? [];
  }, [data, isFilterActive, allProductFilter]);

  const sortedProducts = useMemo(() => {
    const productsToSort = [...filteredProducts];
    switch (sortOption) {
      case "price-asc":
        return productsToSort.sort(
          (a, b) => Number(a.product.price) - Number(b.product.price)
        );
      case "price-desc":
        return productsToSort.sort(
          (a, b) => Number(b.product.price) - Number(a.product.price)
        );
      case "latest":
        return productsToSort.sort(
          (a, b) =>
            new Date(b.product.created_at).getTime() -
            new Date(a.product.created_at).getTime()
        );
      case "popular":
        return productsToSort.sort(
          (a, b) => (b.product.rating ?? 0) - (a.product.rating ?? 0)
        );
      default:
        return productsToSort;
    }
  }, [sortOption, filteredProducts]);

  const paginatedProducts = useMemo(() => {
    return sortedProducts.slice((page - 1) * pageSize, page * pageSize);
  }, [sortedProducts, page]);

  const totalPages = Math.ceil(sortedProducts.length / pageSize);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleProduct = (id: string) => route.push(`/product/${id}`);

  const { isPending, onCreateWishList } = useAddRemoveFavoriteMutation({
    onSuccessCallback: (data: ICreateWishListResponse) =>
      toast.success(data?.message),
    onErrorCallback: (error: IApiError) => toast.error(error.message),
  });

  const toggleWishlist = (id: string, isFavorite: boolean) => {
    const body: ICreateWishListPayload = {
      productId: id,
      action: isFavorite ? "remove" : "add",
    };
    onCreateWishList(body);
    wishListRefetch();
  };

  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return (
      <p className="text-center text-[1rem] 2xl:text-[1vw] py-10 2xl:py-[2.5vw]">
        Loading or no data available...
      </p>
    );
  }

  const breadcrumbs = [
    { label: "Categories", href: "#" },
    { label: "Wishlist" },
  ];

  return (
    <div>
      <CommonHero breadcrumbs={breadcrumbs} />
      <div className="p-6 2xl:p-[1.5vw] relative">
        <div className="flex md:space-x-6">
          {/* Sidebar */}
          <div
            className={`flex h-full lg:h-auto lg:w-1/4 md:w-1/2 w-auto p-4 2xl:p-[1vw] lg:relative absolute top-0 left-0 bg-white rounded-lg 2xl:rounded-[0.5vw] duration-300 ${
              isSidebarOpen
                ? "translate-x-0"
                : "lg:translate-x-0 translate-x-[-100%]"
            }`}
          >
            <WishlistSidebar
              defaultCategory=""
              setIsSidebarOpen={setIsSidebarOpen}
              setAllProductFilter={(
                filtered: IWishListGetResponseData[] | undefined
              ) => {
                const safeData = filtered ?? [];
                setAllProductFilter(safeData);
                setIsFilterActive(safeData.length > 0);
              }}
              wishlistData={data ?? []}
            />
          </div>

          {/* Product List */}
          <div className="flex flex-col w-full">
            <div className="flex md:flex-row flex-col gap-4 items-center justify-between w-full p-2 my-2">
              <div className="flex justify-between items-center space-x-3 w-full">
                <BiMenuAltRight
                  size={30}
                  className="cursor-pointer flex lg:hidden mt-5"
                  onClick={toggleSidebar}
                />
                <div>
                  <label
                    htmlFor="sort"
                    className="text-gray-700 text-[1rem] 2xl:text-[1.1vw] mr-2"
                  >
                    Sort by:
                  </label>
                  <select
                    id="sort"
                    name="sort"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="text-[1rem] border rounded-md px-3 py-1 bg-white"
                  >
                    <option value="latest">Latest</option>
                    <option value="popular">Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
              <div className="text-[1rem] 2xl:text-[1.1vw] font-medium text-gray-700">
                {sortedProducts.length} Results Found
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProducts.map((item) => (
                <div
                  key={item.id}
                  className="relative border rounded-lg shadow-sm p-4 flex flex-col items-center"
                >
                  <div className="w-[200px] h-[200px]">
                    <Image
                      src={item?.product?.gallery?.[0] || "/no-image.jpg"}
                      alt={item?.product?.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <div className="absolute top-2 right-2 flex flex-col gap-2">
                    <button
                      disabled={isPending}
                      onClick={() =>
                        toggleWishlist(item?.id, item?.product?.isFavorite)
                      }
                      className="p-1 bg-white rounded-full shadow"
                    >
                      {item.product?.isFavorite ? (
                        <AiFillHeart className="text-red-500 text-xl" />
                      ) : (
                        <AiOutlineHeart className="text-gray-500 text-xl" />
                      )}
                    </button>
                    <button className="p-1 bg-white rounded-full shadow hover:scale-110 transition">
                      <Eye
                        size={20}
                        className="text-gray-600 w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                        onClick={() => handleProduct(item?.id)}
                      />
                    </button>
                  </div>
                  <div className="w-full mt-2 ">
                    <h3 className="font-bold text-[1rem] 2xl:text-[1.1vw] ">
                      {item?.product?.name}
                    </h3>
                    <Rating rating={Math.round(item?.product?.rating)} />
                    <div className="flex gap-2 mt-1">
                      <span className="text-purple-600 font-semibold text-[1rem] 2xl:text-[1.1vw]">
                        AED {item?.product?.price}
                      </span>
                      <span className="line-through text-gray-500 text-[1rem] 2xl:text-[1.1vw]">
                        AED {item?.product?.finalPrice}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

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
