"use client";

import { useState } from "react";
import Image from "next/image";
import { Button, HeadingTitle, Rating } from "@/components";
import { SingleElectronic } from "@/constants";
import {
  ICreateWishListPayload,
  ICreateWishListResponse,
  TClothingProduct,
  useAddRemoveFavoriteMutation,
  useAuthStore,
  useClothingQuery,
} from "@/services";
import { useCartStore } from "@/services";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { UnionIcon } from "@/features/icons";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { IApiError } from "@/utils";

/**
 * Clothing Component
 *
 * This component displays a collection of clothing items with a highlighted featured product.
 * It fetches data using `useClothingQuery` and shows a loading message if data is unavailable.
 * Users can add items to their cart, and the interface includes dynamic ratings and pricing.
 *
 * Features:
 * - Displays a highlighted product with name, season, discount, and image.
 * - Fetches and renders a list of clothing items with pricing and ratings.
 * - Implements an "Add to Cart" button that redirects users to the cart page.
 * - Responsive design using Tailwind CSS.
 */
export function Clothing() {
  const router = useRouter();
  const { activeSession } = useAuthStore();
  const { addItem, items, updateItemQuantity } = useCartStore();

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
    RefetchClothing();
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

  // Destructure properties from the highlighted product object
  const { name, season, discount, image } = SingleElectronic;

  const { isError, isLoading, data, RefetchClothing } = useClothingQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  if (hasNoData) {
    return;
  }
  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading data...</div>;
  }

  const handleAddToCart = (item: TClothingProduct) => {
    if (!activeSession) {
      toast.warning("Please log in to add items to your cart.");
      router.push("/sign-in/customer");
    } else {
      const hashProductInCart = items.find((i) => i.id === item.id);
      if (hashProductInCart) {
        // already in cart
      } else {
        handleIncrement(item.id);

        addItem({
          ...item,
          vendorId:
            typeof item.vendorId === "string" ? item.vendorId : item.vendorId,
        });
        toast.success("add to cart successfully.");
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

  //   //function for navigate more product page
  const handleMoreProduct = () => {
    const id = "Clothing";
    router.push(`/product?category=${id}`);
  };

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section heading with title and subtitle */}
      <HeadingTitle
        title="Glam Up -"
        subtitle="The Ultimate Fashion"
        products={true}
        onClick={handleMoreProduct}
      />

      {/* Main content area */}
      <div className="mx-auto px-4 py-6">
        <div className="gap-6 flex lg:flex-row flex-col">
          {/* Highlighted product card */}
          <div className="bg-paleBlue relative border rounded-lg shadow-md text-center">
            <div className="flex flex-col items-center justify-start pt-2">
              <p className="font-light text-[1.2rem] 2xl:text-[1.4vw]">
                {season}
              </p>
              <h1 className="text-darkBlue font-bold text-[1.7rem] 2xl:text-[2vw]">
                {name}
              </h1>
              <h1 className="text-darkBlue font-bold text-[1.7rem] 2xl:text-[2vw]">
                {discount}
              </h1>
            </div>
            <div className="lg:w-[20rem] lg:h-[20rem] w-full 2xl:w-[20vw] 2xl:h-[20vw]">
              <Image
                src={image}
                alt="Summer Sale"
                className="w-full h-full rounded-lg object-cover"
              />
            </div>
          </div>

          {/* Clothing items list */}
          <div className="flex overflow-x-auto clothing-container gap-2">
            {data?.map((product) => (
              <div
                key={product.id}
                className="border rounded-lg shadow-sm p-1 md:p-2 relative group"
              >
                <button
                  disabled={isPending}
                  onClick={() => toggleWishlist(product.id, product.isFavorite)}
                  className="absolute top-2 right-2 z-50 p-2 rounded-full bg-white shadow-md"
                >
                  {product.isFavorite ? (
                    <AiFillHeart className="text-red-500 text-xl" />
                  ) : (
                    <AiOutlineHeart className="text-gray-500 text-xl" />
                  )}
                </button>
                {product.discount != null && (
                  <div className="flex flex-col justify-between gap-4 pb-[1.5rem] absolute z-50 left-[1.5rem]">
                    <h5
                      className="flex justify-center text-[1rem] bg-white 2xl:text-[1.1vw] 
                     px-[0.7rem] 2xl:px-[0.7vw] space-y-2 rounded-md font-SemiBold"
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

                <div className="w-[15rem] h-[20rem] 2xl:w-[15vw] 2xl:h-[20vw] relative">
                  <Image
                    src={product?.gallery[0]}
                    alt={product.name}
                    width={150}
                    height={150}
                    className="object-contain w-full h-full rounded-lg"
                  />
                  {/* Add to Cart button appears on hover */}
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
                <div className="flex flex-col 2xl:gap-[0.8vw] 2xl:p-[0.5vw]">
                  <h3 className="font-bold mt-2 text-[1rem] 2xl:text-[1.4vw]">
                    {product.name}
                  </h3>
                  <Rating rating={Math.round(product.rating)} />
                  <div className="flex items-center gap-4">
                    <p className="font-semibold text-purple-600 text-[0.9rem] 2xl:text-[1.1vw]">
                      {product.price}
                    </p>
                    {/* <p className="line-through text-gray-500 text-[0.9rem] 2xl:text-[1.1vw]">
                      {product.originalPrice}
                    </p> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
