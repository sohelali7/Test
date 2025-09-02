"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SingleFreshPics } from "@/constants/fresh-pics-data";
import { ShoppingIcon } from "@/features/";
import { Button, HeadingTitle, Rating } from "@/components";
import { ArrowRightIcon } from "@/features/icons";
import {
  TNewArrival,
  useAuthStore,
  useCartStore,
  useFreshPicksQuery,
} from "@/services";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

/**
 * FreshPicks Component
 *
 * Displays a section showcasing fresh product picks with a featured product
 * and additional products in a grid layout.
 */
export function FreshPicks() {
  const router = useRouter();
  const { activeSession } = useAuthStore();
  const { addItem, items, updateItemQuantity } = useCartStore();
  const { isError, isLoading, productData } = useFreshPicksQuery();
  const hasNoData = !productData || productData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  const { sale, image } = SingleFreshPics;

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

  const [displayCount, setDisplayCount] = useState(9);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 768) {
        setDisplayCount(5); // Mobile: 5 products
      } else {
        setDisplayCount(9); // Others: 9 products
      }
    };

    updateCount(); // Initial load
    window.addEventListener("resize", updateCount); // Resize listener
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const handleMoreProduct = () => {
    const id = "Clothing";
    router.push(`/product?category=${id}`);
  };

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

  if (hasNoData) {
    return;
  }
  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading data...</div>;
  }

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section Heading */}
      <HeadingTitle
        title="Fresh Picks"
        subtitle="Freshness Delivered Daily!"
        products={true}
        // onClick={handleMoreProduct}
      />

      <div className="py-6">
        {/* Grid for Featured and Additional Products */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
          {/* Featured Product */}
          <div
            className="bg-purple-50 relative border text-center flex
           flex-col items-center w-full xl:w-[280px] 2xl:w-[20vw] 2xl:h-[24vw]
            xl:h-[390px] md:h-[300px] sm:h-[300px] h-[400px] "
          >
            <div
              className="absolute top-2 inset-0 flex flex-col items-center
             gap-[2rem] 2xl:gap-[2vw] justify-start"
            >
              <p className="font-semibold text-[1rem] 2xl:text-[1.2vw]">
                {sale}
              </p>
              <Button
                customeclass=""
                variant="teal"
                title="Shop Now"
                onClick={handleMoreProduct}
                rightIcon={
                  <ArrowRightIcon
                    customMargin={2}
                    width={18}
                    height={18}
                    fill="#ffff"
                  />
                }
                widthClass="w-40 2xl:w-[10vw]"
                heightClass="h-12 2xl:h-[3vw]"
              />
            </div>

            <Image
              src={image}
              alt="Summer Sale"
              className="w-full h-full rounded-lg object-cover"
            />
          </div>

          {/* Additional Products Grid */}
          <div
            className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 
          lg:grid-cols-3 md:grid-cols-2 gap-6"
          >
            {productData?.slice(0, displayCount)?.map((product) => (
              <div
                key={product.id}
                className="border p-4 md:w-full lg:w-[290px] h-[120px] 2xl:w-[20vw]
                2xl:h-[7vw] flex justify-between items-center 2xl:p-[1vw]"
              >
                {/* Product Image */}
                <div className="w-[5rem] h-[5rem] 2xl:w-[5vw] 2xl:h-[5vw] px-2">
                  <Image
                    src={product.gallery[0]}
                    alt={product.name}
                    width={300}
                    height={200}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>

                {/* Product Details */}
                <div>
                  <h3 className="font-bold mt-2 text-[1rem] 2xl:text-[1.2vw]">
                    {product.name.length > 15
                      ? `${product.name.slice(0, 15)}...`
                      : product.name}
                  </h3>
                  <Rating rating={Math.round(product.rating)} />
                  <div className="flex items-center gap-4">
                    <p className="font-semibold text-purple-600 text-[1rem] 2xl:text-[1.2vw]">
                      AED {product.finalPrice}
                    </p>
                    {/* <p className="line-through text-gray-500 text-[1rem] 2xl:text-[1vw]">
                      AED {product.price}
                    </p> */}
                  </div>
                </div>

                {/* Shopping Icon */}
                <div
                  className="rounded-full bg-lightGray p-2 cursor-pointer"
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingIcon customSize="w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
