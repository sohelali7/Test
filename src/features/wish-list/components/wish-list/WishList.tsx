'use client'

import { Button, Table } from "@/components";
import { Icons } from "@/constants";
import { useWishListQuery } from "@/services";
import Image from "next/image";
import { MdOutlineCancel } from "react-icons/md";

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
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);
  console.log("->>>>>>>>>>>>>>>>>>>.", data);

  return (
    <div className="space-y-4">
      {/* Table Component displaying wishlist items */}
      <Table
        headerStyles={{
          PRODUCTS: "min-w-[14rem] 2xl: min-w-[20vw]",
          PRICE: "min-w-[10rem] 2xl: min-w-[12vw]",
          "STOCK STATUS": "min-w-[15rem] 2xl: min-w-[14vw]",
          Action: "min-w-[12rem] 2xl: min-w-[8vw]",
        }}
        headers={["PRODUCTS", "PRICE", "STOCK STATUS", "Action"]}
        data={data || []}
        renderCell={(item, header) => {
          console.log("->>>>>>>", item);
          switch (header) {
            case "PRODUCTS":
              return (
                <div className="flex items-center gap-2 2xl:gap-4">
                  <div className=" w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]  ">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={200}
                      height={50}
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
                  className={`text-[1.2rem] 2xl:text-[1.5vw] px-2 py-1 rounded-lg w-[9rem] 2xl:w-[11vw] ${
                    item?.product?.status
                      ? "text-green-600" // Green for in-stock items
                      : "text-red-500" // Red for out-of-stock items
                  }`}
                >
                  {item?.product?.status ? "In Stock" : "Out of Stock"}
                </div>
              );
            case "Action":
              return (
                <div className="flex justify-center items-center gap-5">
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
      <div className="flex flex-col md:flex-row gap-2 items-start md:items-center py-4 2xl:py-[1vw]">
        <h2 className="text-lg 2xl:text-[1.5vw] font-semibold">Share :</h2>
        <div className="flex flex-row gap-2">
          {Icons.map((items) => {
            return (
              <div
                key={items.id}
                className="p-[0.7rem] 2xl:p-[0.7vw] rounded-full bg-teal-500"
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
