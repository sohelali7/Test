"use client";

import { useState } from "react";
import Image from "next/image";
import { MdOutlineCancel } from "react-icons/md";
import { toast } from "react-toastify";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

import { Button, Table } from "@/components";
import type { IWishListGetResponseData } from "@/services";

import {
  ICreateWishListPayload,
  ICreateWishListResponse,
  useAddRemoveFavoriteMutation,
  useCartStore,
  useWishListQuery,
} from "@/services";
import { Pagination } from "../pagination";
import { IApiError } from "@/utils";

export function WishList() {
  const { addItem, items, updateItemQuantity, removeItem } = useCartStore();

  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 5;

  const { isError, isLoading, data = [], wishListRefetch } = useWishListQuery();
  const shouldRenderFallback = isLoading || isError || data.length === 0;

  // Pagination
  const totalPages = Math.ceil(data.length / entriesPerPage);
  const currentData = data.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  const { onCreateWishList } = useAddRemoveFavoriteMutation({
    onSuccessCallback: (data: ICreateWishListResponse) => {
      toast.success(data?.message);
      wishListRefetch();
    },
    onErrorCallback: (error: IApiError) => toast.error(error.message),
  });

  const removeFromWishlist = (id: string) => {
    const body: ICreateWishListPayload = {
      productId: id,
      action: "remove",
    };
    onCreateWishList(body);
  };

  const handleAddToCart = (wishlistItem: IWishListGetResponseData) => {
    const product = wishlistItem.product;

    const existingItem = items.find((i) => i.id === product.id);

    if (existingItem) {
      updateItemQuantity(product.id!, existingItem.productQuantity + 1);
      toast.success("Quantity increased!");
    } else {
      const cartItem = {
        id: product.id!,
        vendorId: "",
        created_at: product.created_at,
        updated_at: product.updated_at,
        name: product.name,
        description: product.description || "",
        price: product.price,
        productQuantity: 1,
        quantity: product.quantity,
        discount: product.discount,
        gallery: product.gallery || [],
        isApproved: product.isApproved ?? false,
        status: product.status || "",
        isFeatured: product.isFeatured ?? false,
        stockQuantity: product.stockQuantity,
        finalPrice: product.finalPrice,
        rating: product.rating,
        offer: "",
        popularTags: product.popularTags || [],
      };

      addItem(cartItem);
      toast.success("Item added to cart!");
    }
  };

  const handleIncrement = (productId: string) => {
    const existingItem = Array.isArray(items)
      ? items.find((i) => i.id === productId)
      : undefined;

    if (existingItem) {
      if (existingItem.productQuantity < 10) {
        updateItemQuantity(productId, existingItem.productQuantity + 1);
      } else {
        toast.warning("Max 10 products allowed!");
      }
    }
  };

  const handleDecrement = (productId: string) => {
    const existingItem = Array.isArray(items)
      ? items.find((i) => i.id === productId)
      : undefined;

    if (!existingItem) return;
    if (existingItem.productQuantity > 1) {
      updateItemQuantity(productId, existingItem.productQuantity - 1);
    } else {
      removeItem(productId);
    }
  };

  return (
    <div className="space-y-4 overflow-x-auto ">
      <Table
        headerStyles={{
          PRODUCTS: "min-w-[15rem] 2xl:min-w-[20vw]",
          PRICE: "min-w-[12rem] 2xl:min-w-[12vw]",
          "STOCK STATUS": "min-w-[12rem] 2xl:min-w-[14vw]",
          Action: "min-w-[12rem] 2xl:min-w-[8vw]",
        }}
        headers={["PRODUCTS", "PRICE", "STOCK STATUS", "Action"]}
        data={
          shouldRenderFallback ? Array(entriesPerPage).fill({}) : currentData
        }
        renderCell={(item, header) => {
          if (shouldRenderFallback) {
            return (
              <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
            );
          }

          const product = item.product;
          // Safe way to check
          const inCart = Array.isArray(items)
            ? items.find((i) => i.id === product.id)
            : undefined;

          switch (header) {
            case "PRODUCTS":
              return (
                <div className="flex items-center gap-4 2xl:gap-[1vw]">
                  <div className="w-[5rem] h-[4rem] 2xl:w-[6vw] 2xl:h-[5vw]">
                    <Image
                      src={product?.gallery?.[0] ?? "/fallback-image.png"}
                      alt={product.name}
                      width={150}
                      height={40}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {product.name}
                </div>
              );

            case "PRICE":
              return `AED ${product.price}`;

            case "STOCK STATUS":
              return (
                <div
                  className={`text-[1.1rem] 2xl:text-[1.1vw] py-1 2xl:py-[0.25vw] rounded-lg w-[8rem] 2xl:w-[8vw] bg-[#20B52633] ${
                    product?.status ? "text-[#2C742F]" : "text-red-500"
                  }`}
                >
                  {product?.status ? "In Stock" : "Out of Stock"}
                </div>
              );

            case "Action":
              return (
                <div className="flex justify-center items-center gap-5 2xl:gap-[1.5vw]">
                  {!inCart && (
                    <Button
                      customeclass=""
                      variant="teal"
                      title="Add to Cart"
                      onClick={() => handleAddToCart(item)}
                    />
                  )}

                  {inCart && (
                    <div className="flex justify-center p-2 items-center gap-2 border border-lightGray rounded-full">
                      <div
                        className="inline-flex justify-center items-center cursor-pointer bg-slate-300 gap-x-2 2xl:p-[0.5vw] p-[0.5rem] rounded-full text-gray-800 shadow-sm hover:bg-gray-50"
                        onClick={() => handleDecrement(product.id!)}
                      >
                        <AiOutlineMinus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                      </div>
                      <div className="w-4 text-[1.2rem] 2xl:text-[1.5vw] px-[0.3rem] 2xl:px-[0.5vw]">
                        {inCart.productQuantity}
                      </div>
                      <div
                        className="inline-flex justify-center cursor-pointer items-center bg-slate-300 gap-x-2 2xl:p-[0.5vw] p-[0.5rem] rounded-full text-gray-800 shadow-sm hover:bg-gray-50"
                        onClick={() => handleIncrement(product.id!)}
                      >
                        <AiOutlinePlus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                      </div>
                    </div>
                  )}

                  <MdOutlineCancel
                    color="gray"
                    className="w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw] cursor-pointer"
                    onClick={() => removeFromWishlist(product.id!)}
                  />
                </div>
              );

            default:
              return null;
          }
        }}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
