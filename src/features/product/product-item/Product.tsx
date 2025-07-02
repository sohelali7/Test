"use client";
import { CommonHero, PaginationControls, Rating } from "@/components";
import { ShoppingIcon } from "@/features";
import Image from "next/image";
import { useMemo, useState } from "react";
import { BiMenuAltRight } from "react-icons/bi";
import { ProductFilterSidebar } from "../components";
import {
  ICreateWishListPayload,
  ICreateWishListResponse,
  IProductFilter,
  useAddRemoveFavoriteMutation,
  useProductFilterListingQuery,
} from "@/services";
import { useRouter, useSearchParams } from "next/navigation";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { Eye } from "lucide-react";

export function Product() {
  const id = useSearchParams().get("category");
  const route = useRouter();

  const [page, setPage] = useState(1);
  const pageSize = 15;

  const [allProductFilter, setAllProductFilter] = useState<IProductFilter[]>(
    []
  );
  const [isFilterActive, setIsFilterActive] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [sortOption, setSortOption] = useState("latest");

  const { isError, isLoading, data, productFilterRefetch } =
    useProductFilterListingQuery(id as string);

  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const breadcrumbs = [
    { label: "Categories", href: "#" },
    { label: "Vegetables" },
  ];

  // ✅ Step 1: Filtered products
  const filteredProducts = useMemo(() => {
    return isFilterActive ? allProductFilter : data ?? [];
  }, [data, isFilterActive, allProductFilter]);

  // ✅ Step 2: Sorted products
  const sortedProducts = useMemo(() => {
    const productsToSort = [...filteredProducts];
    switch (sortOption) {
      case "price-asc":
        return productsToSort.sort((a, b) => Number(a.price) - Number(b.price));
      case "price-desc":
        return productsToSort.sort((a, b) => Number(b.price) - Number(a.price));
      case "latest":
        return productsToSort.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      case "popular":
        return productsToSort.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
      default:
        return productsToSort;
    }
  }, [sortOption, filteredProducts]);

  //  Step 3: Paginate sorted data
  const paginatedProducts = useMemo(() => {
    return sortedProducts.slice((page - 1) * pageSize, page * pageSize);
  }, [sortedProducts, page]);

  const totalPages = Math.ceil(sortedProducts.length / pageSize);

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

  const handleRefetchData = () => {
    productFilterRefetch();
  };

  const toggleWishlist = (id: string, isFavorite: boolean) => {
    const body: ICreateWishListPayload = {
      productId: id,
      action: isFavorite ? "remove" : "add",
    };
    onCreateWishList(body);
    handleRefetchData();
  };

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
            <ProductFilterSidebar
              defaultCategory={id ?? ""}
              setAllProductFilter={(filtered) => {
                setAllProductFilter(filtered ?? []);
                setIsFilterActive((filtered ?? []).length > 0);
              }}
              setIsSidebarOpen={setIsSidebarOpen}
            />
          </div>

          {/* Main Product Area */}
          <div className="flex flex-col w-full">
            {/* Sort */}
            <div className="flex md:flex-row flex-col gap-4 items-center justify-between w-full px-2 py-2 space-x-4 sm:space-x-8 my-2">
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
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="text-[0.9rem] 2xl:text-[1vw] border rounded-md px-3 py-1 bg-white shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  >
                    <option value="latest">Latest</option>
                    <option value="popular">Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              <div className="text-[0.9rem] 2xl:text-[0.9vw] font-medium text-gray-700 whitespace-nowrap">
                <span>{sortedProducts.length} Results Found</span>
              </div>
            </div>

            {/* Product Grid */}
            {!shouldRenderFallback ? (
              <p className="text-center py-10">
                Loading or no data available...
              </p>
            ) : (
              <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-2 gap-6">
                {paginatedProducts.map((product) => (
                  <div
                    key={product.id}
                    className=" relative border border-gray rounded-lg shadow-sm p-2 2xl:w-full md:w-full flex flex-col justify-center items-center cursor-pointer"
                  >
                    <div className="w-[10rem] h-[15rem] 2xl:w-[15vw] 2xl:h-[15vw] flex justify-center items-center ">
                      {product.gallery?.[0] && (
                        <Image
                          src={product.gallery[0]}
                          alt={product.name}
                          width={400}
                          height={400}
                          className="w-full h-auto object-cover rounded-lg"
                        />
                      )}
                    </div>
                    <div
                      className="absolute top-2 right-2 flex flex-col 
                                      items-center gap-2"
                    >
                      <button
                        disabled={isPending}
                        onClick={() =>
                          toggleWishlist(product.id, product.isFavorite)
                        }
                        className="p-1 bg-white rounded-full shadow hover:scale-110 transition"
                      >
                        {product.isFavorite ? (
                          <AiFillHeart className="text-red-500 text-xl 2xl:text-[1.5vw]" />
                        ) : (
                          <AiOutlineHeart className="text-gray-500 text-xl 2xl:text-[1.5vw]" />
                        )}
                      </button>

                      <button className="p-1 bg-white rounded-full shadow hover:scale-110 transition">
                        <Eye
                          size={20}
                          className="text-gray-600 w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                          onClick={() => handleProduct(product.id)}
                        />
                      </button>
                    </div>

                    <div className="w-full">
                      <div className="flex justify-between items-end">
                        <div>
                          <h3 className="font-bold mt-2 text-[1rem] 2xl:text-[1.2vw]">
                            {product.name}
                          </h3>
                          <Rating rating={Math.round(product.rating)} />
                          <div className="flex items-center gap-4 2xl:gap-5">
                            <p className="font-semibold text-purple-600 text-[1rem] 2xl:text-[1.2vw]">
                              AED{product.price}
                            </p>
                            <p className="line-through text-gray-500 text-[1rem] 2xl:text-[1vw]">
                              AED{product.originalPrice}
                            </p>
                          </div>
                        </div>
                        <div className="rounded-full bg-skyBlue p-2">
                          <ShoppingIcon customSize=" w-[2rem] h-[2rem] 2xl:w-[3vw] 2xl:h-[3vw]" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* PaginationControls */}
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
