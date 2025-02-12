"use client";

import { Button, Table } from "@/components";
import Image, { StaticImageData } from "next/image";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { MdOutlineCancel } from "react-icons/md";

// Interface for product data in the cart
interface IProduct {
  /** Unique identifier for the product */
  id: number;
  /** Name of the product */
  name: string;
  /** Image source for the product */
  image: StaticImageData;
  /** Price of the product */
  price: number;
  /** Quantity of the product in the cart */
  quantity: number;
}

// Props for the MyShoppingCartProduct component
interface CartProductsProps {
  /** List of products in the cart */
  products: IProduct[];
  /** Function to update the products in the cart */
  setProducts: (products: IProduct[]) => void;
}

/**
 * MyShoppingCartProduct component displays the products in the shopping cart,
 * allowing the user to update the quantity, remove products, and see a breakdown
 * of product details such as price, quantity, and subtotal.
 *
 * @param {IProduct[]} products - The list of products in the cart.
 * @param {(products: IProduct[]) => void} setProducts - Function to update the product list.
 *
 * @returns JSX.Element representing the table of products in the cart.
 */
export function ShoppingCartProduct({
  products,
  setProducts,
}: CartProductsProps) {
  /**
   * Update the quantity of a product in the cart.
   *
   * @param {number} id - The id of the product to update.
   * @param {number} change - The change in quantity (positive or negative).
   */
  const updateQuantity = (id: number, change: number) => {
    setProducts(
      products.map((product) =>
        product.id === id
          ? { ...product, quantity: Math.max(1, product.quantity + change) }
          : product
      )
    );
  };

  /**
   * Remove a product from the cart.
   *
   * @param {number} id - The id of the product to remove.
   */
  const removeProduct = (id: number) => {
    setProducts(products.filter((product) => product.id !== id));
  };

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
            switch (header) {
              case "Product":
                return (
                  <div className="flex items-center gap-2 2xl:gap-4">
                    <div className=" w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]  ">
                      <Image
                        src={item.image}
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
                return `${item.price.toFixed(2)}`;
              case "Quantity":
                return (
                  <div className="flex justify-center p-2 items-center gap-2 border border-lightGray rounded-2xl ">
                    <div
                      className="inline-flex justify-center items-center bg-slate-300 gap-x-2 2xl:p-[0.5vw] text-[1.2rem] 2xl:text-[1.5vw] font-medium rounded-full bg-gray text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label="Decrease"
                    >
                      <AiOutlineMinus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    </div>
                    <div className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:px-[0.5vw] ">
                      {item.quantity}
                    </div>
                    <div
                      className="inline-flex justify-center items-center bg-slate-300 gap-x-2 2xl:p-[0.5vw] text-[1.2rem] 2xl:text-[1.5vw] font-medium rounded-full bg-gray text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label="Increase"
                    >
                      <AiOutlinePlus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    </div>
                  </div>
                );
              case "Subtotal":
                return `$${(item.price * item.quantity).toFixed(2)}`;
              case "Action":
                return (
                  <div className="flex justify-center items-center">
                    <MdOutlineCancel
                      onClick={() => removeProduct(item.id)}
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
          variant="secondary"
          title="Return to Shop"
          heightClass="h-[3.2rem] w-[7rem] 2xl:h-[4vw] 2xl:w-[9vw]"
        />
      </div>
    </div>
  );
}
