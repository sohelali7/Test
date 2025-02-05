"use client";

import { Button, InputField } from "@/components";
import { useState } from "react";
import { RiShoppingBag3Fill } from "react-icons/ri";
import { ImageRegistry } from "@/constants";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Green Capsicum",
    quantity: 5,
    price: 70.0,
    image: ImageRegistry.GreenChilli,
  },
  {
    id: 2,
    name: "Red Capsicum",
    quantity: 1,
    price: 14.0,
    image: ImageRegistry.RedChilli,
  },
];

const paymentMethods = ["COD", "Paypal", "Amazon Pay"];
export function OrderSummary() {
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const subtotal = products.reduce((acc, product) => acc + product.price, 0);

  return (
    <div className="p-4 rounded-lg border border-gray-300">
      <h2 className=" text-[1rem] 2xl:text-[1.5vw] 2xl:leading-[1vw] 2xl:my-[1.5vw]">
        Order Summary
      </h2>
      <div className="space-y-2">
        {/* Product List */}
        {products.map((product) => (
          <div
            key={product.id}
            className="flex justify-between md:justify-start items-center "
          >
            <div className=" w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]">
              <Image
                src={product.image}
                alt="Example Image"
                width={200} // Small width
                height={100} // Small height
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex md:flex-row flex-col md:justify-between md:items-end justify-end items-end  md:w-full ">
              <div
                className="flex justify-start items-center md:mr-[5.25rem] lg:mr-[0.8rem] text-wrap md:text-nowrap 
              text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[1vw] font-semibold "
              >
                {product.name} x{product.quantity}
              </div>
              <div className="flex justify-center items-center font-semibold text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[1vw]">
                ${product.price.toFixed(2)}
              </div>
            </div>
          </div>
        ))}

        <div className="flex justify-between">
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ">
            Subtotal:
          </span>
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw]">
            ${subtotal.toFixed(2)}
          </span>
        </div>
        <hr />
        <div className="flex justify-between">
          <span className=" text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw]">
            Shipping:
          </span>
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw]">
            Free
          </span>
        </div>
        <hr />
        <div className="flex justify-between text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] font-bold">
          <span className="font-bold">Total:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Method */}
      <div className="mt-4">
        <h3 className="text-lg text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] mb-2">
          Payment Method
        </h3>
        <div>
          {paymentMethods.map((method) => (
            <div
              key={method}
              className="flex flex-row items-center space-x-2 2xl:ml-[0.2vw] "
            >
              <InputField
                type="radio"
                name="payment"
                value={method}
                checked={paymentMethod === method}
                onChange={() => setPaymentMethod(method)}
                customClassName=" w-5 h-5 2xl:w-[1.3vw] 2xl:h-[1.3vw] accent-green-500 "
              />
              <span className="mb-[1.3rem] text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[1.3vw]">
                {method}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Checkout Button */}
      <Button
        variant="teal"
        title="Check Out"
        widthClass="w-[100%] "
        leftIcon={
          <RiShoppingBag3Fill
            // customMargin={2}
            // width={25}
            // height={25}
            size={20}
            fill="#ffff"
            className="2xl:w-10 2xl:h-10 2xl:mb-16 2xl:relative 2xl:bottom-3 2xl:z-10 2xl:right-6"
          />
        }
      />
    </div>
  );
}
