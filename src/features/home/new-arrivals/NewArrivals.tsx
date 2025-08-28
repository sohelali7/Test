"use client";
import { Button, HeadingTitle, Rating } from "@/components";
import {
  ICreateWishListPayload,
  ICreateWishListResponse,
  TNewArrival,
  useAddRemoveFavoriteMutation,
  useAuthStore,
  useCartStore,
  useNewArrivalQuery,
} from "@/services";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { UnionIcon } from "@/features/icons";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { IApiError } from "@/utils";

export function NewArrivals() {
  const router = useRouter();
  const { activeSession } = useAuthStore();
  const { addItem, items, updateItemQuantity } = useCartStore();

  const { isError, isLoading, data, newArrivalRefetch } = useNewArrivalQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // ✅ Local state for instant UI toggle
  const [localData, setLocalData] = useState<TNewArrival[] | undefined>(data);

  useEffect(() => {
    setLocalData(data);
  }, [data]);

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
    // 1️⃣ Instant UI update
    setLocalData((prev) =>
      prev?.map((item) =>
        item.id === id ? { ...item, isFavorite: !isFavorite } : item
      )
    );

    // 2️⃣ Backend call
    const body: ICreateWishListPayload = {
      productId: id,
      action: isFavorite ? "remove" : "add",
    };

    onCreateWishList(body, {
      onSuccess: () => {
        newArrivalRefetch(); // backend से latest data fetch
      },
      onError: (error: IApiError) => {
        toast.error(error.message);
        // Revert UI on error
        setLocalData((prev) =>
          prev?.map((item) => (item.id === id ? { ...item, isFavorite } : item))
        );
      },
    });
  };

  const [, setQuantities] = useState<{
    [key: string]: { productQuantity: number };
  }>(
    Array.isArray(items)
      ? items.reduce((acc, item) => {
          acc[item.id] = { productQuantity: 1 };
          return acc;
        }, {} as { [key: string]: { productQuantity: number } })
      : {}
  );

  if (hasNoData) return null;
  if (shouldRenderFallback)
    return <div className="text-center py-4">Loading data...</div>;

  const handleAddToCart = (item: TNewArrival) => {
    if (!activeSession) {
      toast.warning("Please log in to add items to your cart.");
      router.push("/sign-in/user");
    } else {
      const hashProductInCart = items.find((i) => i.id === item.id);
      if (!hashProductInCart) {
        handleIncrement(item.id);
        addItem({
          ...item,
          vendorId:
            typeof item.vendorId === "string" ? item.vendorId : item.vendorId,
        });
        toast.success("Add to cart successfully.");
      }
    }
  };

  const handleIncrement = (itemId: string) => {
    setQuantities((prevState) => {
      const currentQuantity = prevState[itemId]?.productQuantity || 0;
      const newQuantity = currentQuantity + 1;
      updateItemQuantity(itemId, newQuantity);
      return {
        ...prevState,
        [itemId]: { productQuantity: newQuantity },
      };
    });
  };

  const handleMoreProduct = () => {
    router.push("/product");
  };

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <HeadingTitle
        title="What's New"
        subtitle="New Arrivals"
        products={true}
        onClick={handleMoreProduct}
      />

      <div className="flex gap-4 new-arrival-container overflow-x-auto ">
        {localData?.map((product, index) => (
          <div
            key={`${product.id}-${index}`} // ✅ Duplicate key fix
            className="border rounded-lg shadow-sm p-2 flex flex-col items-start relative group "
          >
            <button
              onClick={() => toggleWishlist(product.id, product?.isFavorite)}
              disabled={isPending}
              className="absolute top-2 right-2 z-50 p-2 bg-white shadow-md rounded-full "
            >
              {product.isFavorite ? (
                <AiFillHeart className="text-red-500 text-xl 2xl:text-[1.5vw]" />
              ) : (
                <AiOutlineHeart className="text-gray-500 text-xl 2xl:text-[1.5vw]" />
              )}
            </button>

            {product.discount != null && (
              <div
                className="pb-[1.7rem] absolute z-50 left-[1.5rem] flex flex-col 
              justify-between gap-4"
              >
                <h5
                  className="flex justify-center text-[1rem] 2xl:text-[1.1vw] bg-white 
                 px-[0.7rem] 2xl:px-[0.7vw] font-semBold rounded-md"
                >
                  New
                </h5>
                <span
                  className="flex justify-center bg-bgDiscount text-white 
                px-[0.7rem] 2xl:px-[0.7vw] text-[1rem] 2xl:text-[1.1vw] rounded-md"
                >
                  {product?.discount}%
                </span>
              </div>
            )}
            <div
              className="min-w-[10rem] w-full h-[15rem] lg:h-[17rem] lg:w-[16.5rem] 
            2xl:w-[16vw] 2xl:h-[20vw] hover:bg-white relative"
            >
              <Image
                src={product?.gallery[0]}
                alt={product.name}
                width={150}
                height={150}
                className="object-contain w-full h-full"
              />
              <Button
                title="Add to Cart"
                variant="teal"
                leftIcon={
                  <UnionIcon customSize="h-[1.2rem] w-[1.2rem] 2xl:w-[1.3vw] 2xl:h-[1.3vw]" />
                }
                onClick={() => handleAddToCart(product)}
                customeclass="absolute bottom-[6rem] left-1/2 -translate-x-1/2 px-4 py-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
              />
            </div>
            <div className="flex flex-col justify-start items-start 2xl:gap-[1vw] gap-[0.5rem]">
              <span className="font-bold mt-2 text-[16px] 2xl:text-[1.3vw]">
                {product.name && product.name.length > 15
                  ? product.name.slice(0, 15) + "..."
                  : product.name}
              </span>

              <Rating rating={Math.round(product.rating)} />
              <div className="flex items-center gap-4">
                <p className="font-semibold text-purple-600 text-[14px] 2xl:text-[1vw]">
                  {`AED ${product.price}`}
                </p>
                <p className="line-through text-gray-500 text-[14px] 2xl:text-[1vw]">
                  {product.originalPrice}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
