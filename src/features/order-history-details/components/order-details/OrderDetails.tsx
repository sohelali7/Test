"use client";

import { Table } from "@/components";
import Image, { StaticImageData } from "next/image";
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

export function OrderDetails({ products, setProducts }: CartProductsProps) {
  const removeProduct = (id: number) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    
      <div className="flex justify-center flex-col md:flex-row gap-4 ">
        <Table
          headerStyles={{
            "Product": "min-w-[14rem] 2xl: min-w-[20vw]",
            "Price": "min-w-[10rem] 2xl: min-w-[12vw]",
            "Quantity": "min-w-[10rem] 2xl: min-w-[14vw]",
            "Subtotal": "min-w-[12rem]2xl: min-w-[12vw]",
            "Action": "min-w-[10rem] 2xl: min-w-[8vw]",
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
                  <div className="text-[1.2rem] 2xl:text-[1.5vw] ">
                    x {item.quantity}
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

  );
}
