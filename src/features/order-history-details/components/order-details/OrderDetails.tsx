"use client";

import { Table } from "@/components";
import { MdOutlineCancel } from "react-icons/md";
import { IOrderItem } from "@/services";
import Image from "next/image";

interface OrderDetailsProps {
  orderItems: IOrderItem[];
  setOrderItems: (orderItems: IOrderItem[]) => void;
}

export function OrderDetails({ orderItems, setOrderItems }: OrderDetailsProps) {
  const removeProduct = (productId: string) => {
    setOrderItems(
      orderItems.filter((item) => item?.productId?.id !== productId)
    );
  };

  return (
    <div className="flex justify-center flex-col md:flex-row gap-4 2xl:gap-[1vw]">
      {orderItems.length > 0 ? (
        <Table
          headerStyles={{
            Product: "min-w-[14rem] 2xl:min-w-[20vw]",
            Price: "min-w-[10rem] 2xl:min-w-[12vw]",
            Quantity: "min-w-[10rem] 2xl:min-w-[14vw]",
            Subtotal: "min-w-[12rem] 2xl:min-w-[12vw]",
            Action: "min-w-[10rem] 2xl:min-w-[8vw]",
          }}
          headers={["Product", "Price", "Quantity", "Subtotal", "Action"]}
          data={orderItems}
          renderCell={(item, header) => {
            switch (header) {
              case "Product":
                return (
                  <div className="flex items-center gap-2 2xl:gap-4">
                    <div className="w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]">
                      <Image
                        src={item?.productId?.gallery}
                        alt={item.productId?.name}
                        width={200}
                        height={50}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {item.productId?.name}
                  </div>
                );
              case "Price":
                return `AED${item.price.toFixed(2)}`;
              case "Quantity":
                return (
                  <div className="text-[1.2rem] 2xl:text-[1.5vw]">
                    x {item?.quantity}
                  </div>
                );
              case "Subtotal":
                return `AED ${(item?.price * item?.quantity).toFixed(2)}`;
              case "Action":
                return (
                  <div className="flex justify-center items-center">
                    <MdOutlineCancel
                      onClick={() => removeProduct(item.productId.id)}
                      color="gray"
                      className="w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw] cursor-pointer"
                    />
                  </div>
                );
              default:
                return null;
            }
          }}
        />
      ) : (
        <div className="text-center w-full text-gray-500 py-10">
          No products available
        </div>
      )}
    </div>
  );
}
