"use client";
import { Button, HeadingTitle, Rating } from "@/components";
import {
  TNewArrival,
  useAuthStore,
  useCartStore,
  useNewArrivalQuery,
} from "@/services";
import Image from "next/image";
import { NewArrivalsData } from "@/constants/new-arrivals-data";
import { useState } from "react";
import { useRouter } from "next/navigation";

/**
 * NewArrivals Component
 *
 * This component fetches and displays a list of newly arrived products.
 * It fetches data using `useNewArrivalQuery` and handles loading states.
 * Each product card displays an image, name, discount, rating, and price details.
 *
 * Features:
 * - Displays a "New" badge on each product.
 * - Shows discount percentage.
 * - Uses `HeadingTitle` for section heading.
 * - Renders a horizontally scrollable list of products.
 */
export function NewArrivals() {
  const router = useRouter();
  const { activeSession } = useAuthStore();
  console.log(activeSession, "activeSession");
  const { addItem, items, updateItemQuantity } = useCartStore();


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

  //  const handleCreateSuccess = (data: ICartItemResponse) => {
  //     toast.success(data.message);
  //     // reset(); // Reset form after success
  //   };

  //  const handleCreateError = (error: IApiError) => {
  //     toast.error(error.message);
  //   };
  //   const { onAddToCart } = useAddToCartMutation({
  //     onSuccessCallback: handleCreateSuccess,
  //     onErrorCallback: handleCreateError,
  //   });

  const { isError, isLoading, data } = useNewArrivalQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading offers...</div>;
  }

  // const handleAddToCart = (item: TClothingProduct | TNewArrival) => {
  //   console.log("add to cart item--->>>", item.id);
  //   if (activeSession?.access_token) {
  //     const payload = {
  //       userId: activeSession.user?.id || "",
  //       productId: item.id || "",
  //       quantity: 1,
  //       action: "add",
  //     };
  //     onAddToCart(payload);
  //   } else {
  //     // Redirect to login if needed
  //     alert("Please log in to add items to your cart.");
  //     router.push("/sign-in");
  //   }
  // };

  // Function to handle Add to Cart

  const handleAddToCart = (item: TNewArrival) => {
    if (!activeSession) {
      alert("Please log in to add items to your cart.");
      router.push("/sign-in");
    } else {
      const hashProductInCart = items.find((i) => i.id === item.id);
      if (hashProductInCart) {
      } else {
        handleIncrement(item.id);
        addItem(item);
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

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section Heading */}
      <HeadingTitle
        title="What's New -"
        subtitle="New Arrivals"
        products={true}
      />
      {/* Product List Container */}
      <div className="flex gap-4 new-arrival-container overflow-x-auto ">
        {data?.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg shadow-sm p-2 flex flex-col items-start relative group "
          >
            {product.discount != null && (
              <div className="pb-[1.5rem] absolute z-50 left-[1.5rem]">
                <h5 className="text-[1rem] 2xl:text-[1.1vw] space-y-2 pb-4 2xl:pb-4 font-bold">
                  New
                </h5>
                <span className="bg-green-600 text-white p-[0.7rem] 2xl:p-[0.5vw] text-[0.8rem] 2xl:text-[1.1vw] rounded-xl">
                  {product?.discount} %
                </span>
              </div>
            )}
            <div className="min-w-[10rem] w-full h-[15rem] lg:h-[17rem] lg:w-[16.5rem] 2xl:w-[16vw] 2xl:h-[20vw] hover:bg-white relative">
              <Image
                src={product?.gallery[0]}
                alt={product.name}
                width={150}
                height={150}
                className="object-cover w-full h-full"
              />
              <Button
                title="Add to Cart"
                variant="teal"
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

              <Rating rating={Math.round(NewArrivalsData[0].rating)} />
              <div className="flex items-center gap-4">
                <p className="font-semibold text-purple-600 text-[14px] 2xl:text-[1vw]">
                  {product.price}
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
