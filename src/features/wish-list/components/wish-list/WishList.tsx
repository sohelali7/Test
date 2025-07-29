"use client";

import Image from "next/image";
import { MdOutlineCancel } from "react-icons/md";

import { Button, Table } from "@/components";
import { Icons } from "@/constants";
import { useWishListQuery } from "@/services";

/**
 * WishList Component
 *
 * This component fetches and displays a user's wishlist.
 * It renders a table with product details, including:
 * - Product image and name
 * - Price
 * - Stock status
 * - Actions (Add to Cart & Remove from Wishlist)
 *
 * Additionally, it includes a section for sharing the wishlist via social media icons.
 */
export function WishList() {
  // Fetch wishlist data using the custom hook
  const { isError, isLoading, data } = useWishListQuery();
  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <p className="text-center py-10 2xl:py-[2.5vw]">Loading or no data available...</p>;
  }
  return (
    <div className="space-y-4 overflow-x-auto">
      {/* Table Component displaying wishlist items */}
      <Table
        headerStyles={{
          PRODUCTS: "min-w-[14rem] 2xl: min-w-[20vw]",
          PRICE: "min-w-[10rem] 2xl: min-w-[12vw]",
          "STOCK STATUS": "min-w-[15rem] 2xl: min-w-[14vw]",
          Action: "min-w-[12rem] 2xl: min-w-[8vw]",
        }}
        headers={["PRODUCTS", "PRICE", "STOCK STATUS", "Action"]}
        data={data}
        renderCell={(item, header) => {
          switch (header) {
            case "PRODUCTS":
              return (
                <div className="flex items-center gap-4 2xl:gap-[1vw]">
                  <div className="w-[5rem] h-[4rem] 2xl:w-[6vw] 2xl:h-[5vw]">
                    <Image
                      src={item?.product?.gallery[0] ?? "/fallback-image.png"}
                      alt={item.product.name}
                      width={150}
                      height={40}
                      className="w-full h-full"
                    />
                  </div>
                  {item.product.name}
                </div>
              );
            case "PRICE":
              return `AED ${item.product.price}`;
            case "STOCK STATUS":
              return (
                <div
                  className={`text-[1.1rem] 2xl:text-[1.1vw] py-1 2xl:py-[0.25vw] rounded-lg 2xl:rounded-[0.5vw] w-[8rem] 2xl:w-[8vw] bg-[#20B52633] ${
                    item?.product?.status ? "text-[#2C742F]" : "text-red-500"
                  }`}
                >
                  {item?.product?.status ? "In Stock" : "Out of Stock"}
                </div>
              );
            case "Action":
              return (
                <div className="flex justify-center items-center gap-5 2xl:gap-[1.5vw]">
                  <Button customeclass="" variant="teal" title="Add to Cart" />
                  <MdOutlineCancel
                    color="gray"
                    className=" w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw] "
                  />
                </div>
              );
            default:
              return null;
          }
        }}
      />

      {/* Share Wishlist Section */}
      <div className="flex flex-col md:flex-row gap-2 2xl:gap-[0.5w] items-start md:items-center py-4 2xl:py-[1vw]">
        <h2 className=" 2xl:text-[1vw] font-medium">Share :</h2>
        <div className="flex flex-row gap-2 2xl:gap-[0.5vw]">
          {Icons.map((items) => {
            return (
              <div
                key={items.id}
                className=" p-[0.4rem] 2xl:p-[0.4vw] rounded-full bg-teal-500"
              >
                {items.icon}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
