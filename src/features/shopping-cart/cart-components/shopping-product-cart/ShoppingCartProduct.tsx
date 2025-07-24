"use client";

import { useState } from "react";
import Image from "next/image";
import { MdOutlineCancel } from "react-icons/md";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

import { Button, Table } from "@/components";
import { TCart, useCartStore } from "@/services";
import { useRouter } from "next/navigation";

// Props for the MyShoppingCartProduct component
interface CartProductsProps {
  /** List of products in the cart */
  products: TCart[];
  /** Function to update the products in the cart */
  setProducts: (products: TCart[]) => void;
  setproductId: (id: string) => void;
}

export function ShoppingCartProduct({
  products,
  setProducts,
  setproductId,
}: CartProductsProps) {
  const router = useRouter();
  const { items, removeItem, updateItemQuantity } = useCartStore();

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

  const handleIncrement = (itemId: string) => {
    setQuantities((prevState) => {
      const currentQuantity = prevState[itemId]?.productQuantity || 0;
      const newQuantity = currentQuantity + 1;

      updateItemQuantity(itemId, newQuantity);
      setproductId(itemId);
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
        const { [itemId]: _, ...rest } = prevState;
        removeItem(itemId);
        updateItemQuantity(itemId, 0);
        return rest;
      }
      setproductId(itemId);
      updateItemQuantity(itemId, newQuantity);
      return {
        ...prevState,
        [itemId]: { productQuantity: newQuantity },
      };
    });
  };

  const removeProduct = (id: string) => {
    removeItem(id);
    setproductId(id);
    setProducts(products.filter((product) => product.id !== id));
  };

  // Original headers object array
  const tableHeaders = [
    { label: "Product", key: "Product", sortable: false },
    { label: "Price", key: "Price", sortable: false },
    { label: "Quantity", key: "Quantity", sortable: false },
    { label: "Subtotal", key: "Subtotal", sortable: false },
    { label: "Action", key: "Action", sortable: false },
  ];

  // String keys array for Table component
  const tableHeaderKeys = tableHeaders.map((header) => header.key);
  const handleOnclick = () => {
    router.push("/");
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 2xl:gap-[1vw]">
        <Table
          headerStyles={{
            Product: "min-w-[14rem] 2xl:min-w-[20vw]",
            Price: "min-w-[10rem] 2xl:min-w-[12vw]",
            Quantity: "min-w-[10rem] 2xl:min-w-[14vw]",
            Subtotal: "min-w-[12rem] 2xl:min-w-[12vw]",
            Action: "min-w-[6rem] 2xl:min-w-[8vw]",
          }}
          headers={tableHeaderKeys}
          data={items}
          renderCell={(item, header) => {
            switch (header) {
              case "Product":
                return (
                  <div className="flex items-center gap-2 2xl:gap-[0.5vw]">
                    <div className="w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]">
                      <Image
                        src={item?.gallery[0]}
                        alt={item.name}
                        width={200}
                        height={50}
                        className="w-full h-full"
                      />
                    </div>
                    {item.name}
                  </div>
                );
              case "Price":
                return `${Number(item.price).toFixed(2)}`;
              case "Quantity":
                return (
                  <div className="flex justify-center p-2 2xl:p-[0.5vw] items-center gap-2 2xl:gap-[0.5vw] border border-lightGray rounded-full">
                    <div
                      className="inline-flex justify-center items-center cursor-pointer  bg-slate-300 gap-x-2 2xl:gap-x-[0.5vw] 2xl:p-[0.5vw] p-[0.5rem] rounded-full text-gray-800 shadow-sm hover:bg-gray-50"
                      onClick={() => handleDecrement(item.id)}
                      aria-label="Decrease"
                    >
                      <AiOutlineMinus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    </div>
                    <div className="text-[1.2rem] 2xl:text-[1.5vw] px-[0.3rem] 2xl:px-[0.5vw]">
                      {item?.productQuantity}
                    </div>
                    <div
                      className="inline-flex justify-center cursor-pointer items-center bg-slate-300 gap-x-2 2xl:gap-x-[0.5vw] 2xl:p-[0.5vw] p-[0.5rem] rounded-full text-gray-800 shadow-sm hover:bg-gray-50"
                      onClick={() => handleIncrement(item.id)}
                      aria-label="Increase"
                    >
                      <AiOutlinePlus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    </div>
                  </div>
                );
              case "Subtotal":
                return `AED ${(
                  Number(item.price) * Number(item.productQuantity || 1)
                ).toFixed(2)}`;

              case "Action":
                return (
                  <div className="flex justify-center items-center">
                    <MdOutlineCancel
                      onClick={() => removeProduct(item.id)}
                      color="gray"
                      className="w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw]"
                    />
                  </div>
                );
              default:
                return null;
            }
          }}
        />
      </div>
      <div className="flex justify-center items-center py-[1rem] border-b border-x border-gray rounded-b-lg">
        <Button
          customeclass=""
          variant="secondary"
          title="Return to Shop"
          heightClass="h-[3.2rem] w-[7rem] 2xl:h-[4vw] 2xl:w-[9vw] "
          className="bg-lightGray text-textGrays px-8 2xl:px-[2vw] py-4 2xl:py-[1vw] rounded-lg 2xl:rounded-[0.5vw]"
          onClick={handleOnclick}
        />
      </div>
    </div>
  );
}
