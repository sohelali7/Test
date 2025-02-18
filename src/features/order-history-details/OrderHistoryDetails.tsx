"use client";
import { useState } from "react";
import { initialProducts, Product } from "@/constants";
import {
  AddressCard,
  OrderDetails,
  OrderTotalPayment,
  ProgressBar,
} from "./components";
import { addressDataArray } from "@/constants/order-history-details";

interface AddressData {
  title: string;
  name: string;
  address: string;
  email: string;
  phone: string;
}

export function OrderHistoryDetails() {
  // State to manage products in the cart
  const [products, setProducts] = useState<Product[]>(initialProducts);
  // State to store discount percentage
  const [discount, setDiscount] = useState<number>(0);
  console.log("first", setDiscount);

  // Calculate subtotal price
  const subtotal: number = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  // Calculate total price after discount
  const total: number = subtotal - subtotal * discount;

  return (
    <div className="pb-[15rem] 2xl:pb-[15vw]">
      <div className="w-full bg-white p-4 md:p-6 rounded-lg shadow-lg">
        <div className="flex flex-col md:flex-row justify-start items-center py-2 2xl:py-[0.5vw]">
          <h2 className="text-[1.2rem] 2xl:text-[1.5vw] font-semibold text-purple-700 ">
            Order History
          </h2>
          <span className="pl-4 text-[1rem] 2xl:text-[1.3vw] font-semibold">
            13 Fab 2025 - 01 :30 PM
          </span>
        </div>
        {/* Main content area */}
        <div className="py-2 2xl:py-[0.5vw]">
          <ProgressBar />
        </div>
        <OrderDetails products={products} setProducts={setProducts} />
       <div className="flex flex-col xl:flex-row justify-start lg:justify-between  items-start xl:items-center py-[4rem]">
        <div className="flex flex-col md:flex-row gap-2 2xl:gap-[1vw]">
          {addressDataArray.map((item: AddressData, index: number) => (
            <AddressCard key={index} {...item} />
          ))}
        </div>
        <div className="gap-2 2xl:gap-[1vw]">
          <OrderTotalPayment
            subtotal={subtotal}
            discount={discount}
            total={total}
          />
        </div>
       </div>
      </div>
    </div>
  );
}
