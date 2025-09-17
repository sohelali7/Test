"use client";

import { CommonHero, Dropdown, PaginationControls, Rating } from "@/components";
import { ShoppingIcon } from "@/features";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { BiMenuAltRight } from "react-icons/bi";
import { ProductFilterSidebar } from "../components";
import {
  ICreateWishListPayload,
  ICreateWishListResponse,
  IProductFilter,
  useAddRemoveFavoriteMutation,
  useCartStore,
  useProductFilterListingQuery,
  useSubcategoryFilterQuery,
} from "@/services";
import { useRouter, useSearchParams } from "next/navigation";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import {
  AiFillHeart,
  AiOutlineHeart,
  AiOutlineMinus,
  AiOutlinePlus,
} from "react-icons/ai";
import { Eye } from "lucide-react";

export function Product() {
  const id = useSearchParams().get("category");
  const subcategoryid = useSearchParams().get("category");

  const router = useRouter();
  const { addItem, items, removeItem, updateItemQuantity } = useCartStore();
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

  const {
    // isError: SubcategoryError,
    // isLoading: SubcategoryLoading,
    data: SubcategoryData,
    subcategoryFilterRefetch,
  } = useSubcategoryFilterQuery(id as string);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Products" }];

  // Step 1: Filtered products
  const filteredProducts = useMemo(() => {
    if (isFilterActive && Array.isArray(allProductFilter)) {
      return allProductFilter;
    } else if (Array.isArray(data) && data.length) {
      return data;
    } else if (Array.isArray(SubcategoryData) && SubcategoryData.length) {
      return SubcategoryData;
    } else {
      return [];
    }
  }, [data, isFilterActive, allProductFilter, SubcategoryData]);

  // Step 2: Sorted products
  const sortedProducts = useMemo(() => {
    const productsToSort = [...filteredProducts];

    switch (sortOption) {
      case "price-asc":
        return productsToSort.sort(
          (a, b) => Number(a.finalPrice) - Number(b.finalPrice)
        );
      case "price-desc":
        return productsToSort.sort(
          (a, b) => Number(b.finalPrice) - Number(a.finalPrice)
        );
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
    console.log("check Product id ", id);
    router.push(`/product/${id}`);
  };

  const handleFavouriteSuccessCallback = (data: ICreateWishListResponse) => {
    toast.success(data?.message);
    setTimeout(() => {
      window.location.reload();
    }, 200);
    router.refresh();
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
  const handleIncrement = (productId: string) => {
    const hasProductInCart = items?.find((item) => item?.id === productId);
    if (hasProductInCart) {
      const currentQty = hasProductInCart.productQuantity ?? 0;

      if (currentQty < 10) {
        const newQuantity = currentQty + 1;
        updateItemQuantity(productId, newQuantity);
      } else {
        toast.warning("Max add 10 product!");
      }
    }
  };

  const handleDecrement = (productId: string) => {
    const hasProductInCart = items?.find((item) => item?.id === productId);
    if (hasProductInCart) {
      const currentQty = hasProductInCart.productQuantity ?? 1;

      if (currentQty > 1) {
        const newQuantity = currentQty - 1;
        updateItemQuantity(productId, newQuantity);
      } else if (currentQty === 1) {
        removeItem(productId);
      }
    }
  };

  const handleAddCart = (product: IProductFilter) => {
    const cartItem: IProductFilter = {
      id: product?.id || "",
      name: product?.name || "",
      rating: product?.rating ?? 0,
      isFavorite: product?.isFavorite ?? false,
      total: product?.total ?? product?.price ?? 0,
      created_at: product?.created_at || new Date().toISOString(),
      updated_at: product?.updated_at || new Date().toISOString(),
      description: product?.description ?? "",
      discount: product?.discount ?? 0,
      gallery: product?.gallery ?? [],
      isApproved: product?.isApproved ?? false,
      isFeatured: product?.isFeatured ?? false,
      price: product?.price ?? 0,
      quantity: product?.quantity ?? 1,
      status: product?.status ?? "ACTIVE",
      productQuantity: 1,
      stockQuantity: product?.stockQuantity ?? 0,
      finalPrice: product?.finalPrice ?? product?.price ?? 0,
      offer: product?.offer ?? "",
      popularTags: product.popularTags ?? [],

      vendorId: product?.vendorId || "",
    };
    addItem(cartItem);
  };

  useEffect(() => {
    if (subcategoryid) {
      setTimeout(() => {
        subcategoryFilterRefetch();
      }, 200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subcategoryid]);

  if (isLoading) return <p className="text-center py-10">Loading...</p>;
  if (isError)
    return (
      <p className="text-center py-10 text-red-500">Something went wrong!</p>
    );
  if (!data) return <p className="text-center py-10">No products found.</p>;

  return (
    <div>
      <CommonHero breadcrumbs={breadcrumbs} />
      <div className="p-6 relative">
        <div className="flex md:space-x-6">
          {/* Sidebar */}
          <div
            className={`flex h-full lg:h-auto lg:w-1/4 md:w-[30%] w-auto p-4
    lg:relative absolute top-0 left-0 bg-white bg-opacity-100 rounded-lg shadow-lg z-50
    transition-transform duration-300 ease-in-out
    ${
      isSidebarOpen ? "translate-x-0" : "lg:translate-x-0 translate-x-[-100%]"
    }`}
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
            <div
              className="flex md:flex-row flex-col gap-4 items-center justify-between
            w-full px-2 py-2 space-x-4 sm:space-x-8 my-2"
            >
              <div className="flex justify-between items-center space-x-3 w-full">
                <BiMenuAltRight
                  size={30}
                  className="cursor-pointer flex lg:hidden"
                  onClick={toggleSidebar}
                />
                <div className="flex items-center gap-2 w-[20rem] 2xl:w-[20vw]">
                  <label className="text-[1rem] 2xl:text-[1.1vw] text-gray-700 whitespace-nowrap">
                    Sort by:
                  </label>
                  <Dropdown
                    options={[
                      "Latest",
                      "Popular",
                      "Price: Low to High",
                      "Price: High to Low",
                    ]}
                    selected={
                      sortOption === "latest"
                        ? "Latest"
                        : sortOption === "popular"
                        ? "Popular"
                        : sortOption === "price-asc"
                        ? "Price: Low to High"
                        : "Price: High to Low"
                    }
                    onSelect={(value) => {
                      if (value === "Latest") setSortOption("latest");
                      if (value === "Popular") setSortOption("popular");
                      if (value === "Price: Low to High")
                        setSortOption("price-asc");
                      if (value === "Price: High to Low")
                        setSortOption("price-desc");
                    }}
                    className="flex-1"
                  />
                </div>
              </div>

              <div
                className="text-[0.9rem] 2xl:text-[0.9vw] font-medium text-gray-700
               whitespace-nowrap"
              >
                <span>{sortedProducts.length} Results Found</span>
              </div>
            </div>

            {/* Product Grid */}
            {/* {shouldRenderFallback ? (
              <p className="text-center py-10">
                Loading or no data available...
              </p>
            ) : ( */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-2 gap-6">
              {paginatedProducts.map((product) => {
                const hasProductInCart = Array.isArray(items)
                  ? items.find((item) => item?.id === product.id)
                  : null;
                return (
                  <div
                    key={product.id}
                    className=" relative border border-gray rounded-lg shadow-sm p-3 2xl:p-8 2xl:w-full
                     md:w-full flex flex-col justify-center items-center cursor-pointer overflow-hidden  "
                  >
                    <div
                      className="w-[10rem] h-[15rem] 2xl:w-[15vw] 2xl:h-[15vw] 
                       flex justify-center items-center select-none"
                      style={{ WebkitTapHighlightColor: "transparent" }}
                    >
                      {product.gallery?.[0] && (
                        <Image
                          src={product.gallery[0]}
                          alt={product.name}
                          width={300}
                          height={150}
                          className="w-full h-full object-contain rounded-lg"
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
                        className="p-1 2xl:p-3 bg-white rounded-full shadow hover:scale-110 transition"
                      >
                        {product.isFavorite ? (
                          <AiFillHeart className="text-red-500 text-xl 2xl:text-[1.5vw]" />
                        ) : (
                          <AiOutlineHeart className="text-gray-500 text-xl 2xl:text-[1.5vw]" />
                        )}
                      </button>

                      <button
                        onClick={() => {
                          handleProduct(product?.id);
                          console.log("Navigate to:", product?.id);
                        }}
                        className="p-1 bg-white rounded-full shadow hover:scale-110 transition"
                      >
                        <Eye
                          size={20}
                          className="text-gray-600 w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                        />
                      </button>
                    </div>

                    <div className="w-full">
                      <div className="flex justify-between items-end">
                        <div>
                          <h3
                            className="font-bold mt-2 text-[1rem] 2xl:text-[1.2vw]"
                            style={{ WebkitTapHighlightColor: "transparent" }}
                          >
                            {product.name?.length > 18
                              ? `${product.name.substring(0, 18)}...`
                              : product.name}
                          </h3>

                          <Rating rating={Math.round(product.rating)} />
                          <div className="flex items-center gap-4 2xl:gap-5">
                            <p className="font-semibold text-purple-600 text-[1rem] 2xl:text-[1.2vw]">
                              AED {product.price}
                            </p>
                            {/* <p className="line-through text-gray-500 text-[1rem] 2xl:text-[1vw]">
                              AED {product.finalPrice}
                            </p> */}
                          </div>
                        </div>
                        {hasProductInCart ? null : (
                          <div
                            className="rounded-full bg-skyBlue p-2 cursor-pointer"
                            onClick={() => handleAddCart(product)}
                          >
                            <ShoppingIcon customSize="w-[2rem] h-[2rem] 2xl:w-[3vw] 2xl:h-[3vw]" />
                          </div>
                        )}

                        {/* Quantity Controls */}
                        {hasProductInCart ? (
                          <div className="flex justify-center p-2 items-center gap-2 border border-lightGray rounded-full">
                            <div
                              className="inline-flex justify-center items-center cursor-pointer bg-slate-300 gap-x-2 2xl:p-[0.5vw] p-[0.5rem] rounded-full text-gray-800 shadow-sm hover:bg-gray-50"
                              onClick={() => handleDecrement(product.id)}
                              aria-label="Decrease"
                            >
                              <AiOutlineMinus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                            </div>

                            <div className=" text-[1.2rem] 2xl:text-[1.5vw] px-[0.3rem] 2xl:px-[0.5vw]">
                              {hasProductInCart?.productQuantity || 1}
                            </div>

                            <div
                              className="justify-center cursor-pointer items-center bg-slate-300 gap-x-2 2xl:p-[0.5vw] p-[0.5rem] rounded-full text-gray-800 shadow-sm hover:bg-gray-50 "
                              onClick={() => handleIncrement(product.id)}
                              aria-label="Increase"
                            >
                              <AiOutlinePlus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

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
