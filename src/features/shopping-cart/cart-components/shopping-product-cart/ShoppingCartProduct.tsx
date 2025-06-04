"use client";

import { useState } from "react";
// import Image from "next/image";
import { MdOutlineCancel } from "react-icons/md";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

import { Button, Table } from "@/components";
import {
  ICartItemResponse,
  TCart,
} from "@/services/apis/clients/community-client/types";
import { useAddToCartMutation, useAuthStore, useCartStore } from "@/services";
import Image from "next/image";
import { toast } from "react-toastify";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";

// Props for the MyShoppingCartProduct component
interface CartProductsProps {
  /** List of products in the cart */
  products: TCart[];
  refetchAllCart:()=>void
  /** Function to update the products in the cart */
}

/**
 * MyShoppingCartProduct component displays the products in the shopping cart,
 * allowing the user to update the quantity, remove products, and see a breakdown
 * of product details such as price, quantity, and subtotal.
 *
 * @param {TCart[]} products - The list of products in the cart.
 * @param {(products: TCart[]) => void} setProducts - Function to update the product list.
 *
 */
export function ShoppingCartProduct({ products, refetchAllCart }: CartProductsProps) {
  const { items, removeItem, updateItemQuantity } = useCartStore();

  const { activeSession } = useAuthStore();
  const router = useRouter()
  /**
   * Update the quantity of a product in the cart.
   *
   * @param {string} id - The id of the product to update.
   * @param {number} change - The change in quantity (positive or negative).
   */

  const handleCreateSuccess = (data: ICartItemResponse) => {
    toast.success(data.message);
    // reset(); // Reset form after success
    refetchAllCart();
  };

  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const handleRemoveToCart = (id: string) => {
    if (activeSession?.access_token) {
      const payload = {
        userId: activeSession.user?.id || "",
        productId: id || "",
        quantity: 1,
        action: "remove",
      };
      console.log("Removing product payload:", payload);
      onAddToCart(payload);
    } else {
      // Redirect to login if needed
      alert("Please log in to add items to your cart.");
      // router.push("/sign-in");
    }
  };

  const handleOnclick = () =>{
    router.push("/")
  }

  const [, setQuantities] = useState<{
    [key: string]: { productQuantity: number };
  }>(
    items?.reduce(
      (acc, item) => ({
        ...acc,
        [item.id]: { productQuantity: 1 }, // Include productQuantity in each item
      }),
      {}
    )
  );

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

  const handleDecrement = (itemId: string) => {
    setQuantities((prevState) => {
      const currentQuantity = prevState[itemId]?.productQuantity || 0;
      const newQuantity = Math.max(currentQuantity - 1, 0);

      if (newQuantity === 0) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { [itemId]: _, ...rest } = prevState; // Remove the key when quantity is 0
        removeItem(itemId);
        updateItemQuantity(itemId, 0);
        return rest;
      }
      updateItemQuantity(itemId, newQuantity);
      return {
        ...prevState,
        [itemId]: { productQuantity: newQuantity },
      };
    });
  };

  const { onAddToCart } = useAddToCartMutation({
    onSuccessCallback: handleCreateSuccess,
    onErrorCallback: handleCreateError,
  });
  /**
   * Remove a product from the cart.
   *
   * @param {string} id - The id of the product to remove.
   */
  // const removeProduct = (id: string) => {
  //   removeItem(id);
  //   console.log(products.filter((product) => product.id !== id));
  // };

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 ">
        <Table
          headerStyles={{
            Product: "min-w-[14rem] 2xl: min-w-[20vw]",
            Price: "min-w-[10rem] 2xl: min-w-[12vw]",
            Quantity: "min-w-[10rem] 2xl: min-w-[14vw]",
            Subtotal: "min-w-[12rem]2xl: min-w-[12vw]",
            Action: "min-w-[6rem] 2xl: min-w-[8vw]",
          }}
          headers={["Product", "Price", "Quantity", "Subtotal", "Action"]}
          data={products}
          renderCell={(item, header) => {
            console.log("LLLLLLLLL", item);
            switch (header) {
              case "Product":
                return (
                  <div className="flex items-center gap-2 2xl:gap-4">
                    <div className=" w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]  ">
                      <Image
                        src={item?.image[0]}
                        alt={item.image}
                        width={200}
                        height={50}
                        className="w-full h-full"
                      />
                    </div>
                    {item.productName}
                  </div>
                );
              case "Price":
                return `${item.price}`;
              case "Quantity":
                return (
                  <div className="flex justify-center p-2 items-center gap-2 border border-lightGray rounded-full ">
                    <div
                      className="inline-flex justify-center items-center bg-slate-300 gap-x-2 2xl:p-[0.5vw] p-[0.5rem]  rounded-full text-gray-800 shadow-sm hover:bg-gray-50 "
                      onClick={() => handleDecrement(item.id)}
                      aria-label="Decrease"
                    >
                      <AiOutlineMinus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
                    </div>
                    <div className="text-[1.2rem] 2xl:text-[1.5vw] px-[0.3rem] 2xl:px-[0.5vw] ">
                      {item.quantity}
                    </div>
                    <div
                      className="inline-flex justify-center items-center bg-slate-300 gap-x-2 2xl:p-[0.5vw] p-[0.5rem]  rounded-full text-gray-800 shadow-sm hover:bg-gray-50 "
                      onClick={() => handleIncrement(item.id)}
                      aria-label="Increase"
                    >
                      <AiOutlinePlus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    </div>
                  </div>
                );
              case "Subtotal":
                return `AED ${item.price * item.quantity}`;
              case "Action":
                return (
                  <div className="flex justify-center items-center">
                    <MdOutlineCancel
                      onClick={() => handleRemoveToCart(item.productId)}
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
      </div>
      <div className="flex justify-center items-center py-[1rem] border-b border-x border-gray ">
        <Button
          customeclass=""
          variant="secondary"
          title="Return to Shop"
          onClick={handleOnclick}
          heightClass="h-[3.2rem] w-[7rem] 2xl:h-[4vw] 2xl:w-[9vw]"
        />
      </div>
    </div>
  );
}
