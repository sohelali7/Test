"use client";

import { Button, Table } from "@/components";
import Image, { StaticImageData } from "next/image";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { MdOutlineCancel } from "react-icons/md";

interface IProduct {
  id: number;
  name: string;
  image: StaticImageData;
  price: number;
  quantity: number;
}

interface CartProductsProps {
  products: IProduct[];
  setProducts: (products: IProduct[]) => void;
}

export function MyShoppingCartProduct({
  products,
  setProducts,
}: CartProductsProps) {
  const updateQuantity = (id: number, change: number) => {
    setProducts(
      products.map((product) =>
        product.id === id
          ? { ...product, quantity: Math.max(1, product.quantity + change) }
          : product
      )
    );
  };

  const removeProduct = (id: number) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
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
                    // type="button"
                    className=" inline-flex justify-center items-center gap-x-2 2xl:p-[0.5rem] text-[1.2rem] 2xl:text-[1.5vw] font-medium rounded-full bg-gray text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
                    onClick={() => updateQuantity(item.id, -1)}
                    aria-label="Decrease"
                  >
                    <AiOutlineMinus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </div>
                  <div className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:px-[0.5vw] ">
                    {item.quantity}
                  </div>
                  <div
                    // type="button"
                    className=" inline-flex justify-center items-center gap-x-2 2xl:p-[0.5rem] text-[1.2rem] 2xl:text-[1.5vw] font-medium rounded-full  bg-gray text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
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
                    className="text-red-500 w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw] "
                  />
                </div>
              );
            default:
              return null;
          }
        }}
      />
      <div className="flex justify-center">
        <Button variant="teal" title="Return to shop" />
      </div>
    </div>
  );
}
