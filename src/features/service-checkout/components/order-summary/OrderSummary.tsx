"use client";

import { Button, InputField } from "@/components";
import { useState } from "react";
import { RiShoppingBag3Fill } from "react-icons/ri";
import Image from "next/image";
import { IServiceData, IServiceItem } from "@/services";

const paymentMethods = ["COD", "STRIPE"];

interface Address {
  id: number;
  name: string;
  address: string;
  phone: string;
}
type Props = {
  data: IServiceItem;
  products?: IServiceData;
  address: Address | null;
  billing: IServiceItem | null;
};

export function OrderSummary({ data, products, address, billing }: Props) {
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const matchedPackage = products?.subservices[0].packages.find((pkg) =>
    data?.packages?.includes(pkg.id)
  );
  const servicePrice = matchedPackage ? Number(matchedPackage.price) : 0;
  console.log("OrderSummary:::", matchedPackage);
  console.log("OrderSummary:address::", address);
  console.log("OrderSummary:billing::", billing);

  const handleSubmit = () => {

  };

  return (
    <div className="p-4 rounded-lg border border-gray-300">
      <h2 className=" text-[1rem] 2xl:text-[1.5vw] 2xl:leading-[1vw] 2xl:my-[1.5vw]">
        Order Summary
      </h2>

      {/* Show matched service package */}
      {matchedPackage && (
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]">
              <Image
                src={matchedPackage.image}
                alt={matchedPackage.name}
                width={200}
                height={100}
                className="object-contain w-full h-full"
              />
            </div>
            <div>
              <h3 className="font-semibold text-[1rem] 2xl:text-[1.3vw]">
                {matchedPackage.name}
              </h3>
              <p className="text-[1rem] 2xl:text-[1.2vw] text-gray-600">
                ${servicePrice.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ">
            Subtotal:
          </span>
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw]">
            ${servicePrice.toFixed(2)}
          </span>
        </div>
        <hr />
        <div className="flex justify-between text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] font-bold">
          <span className="font-bold">Total:</span>
          <span>${servicePrice.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Method */}
      <div className="mt-4">
        <h3 className="text-lg text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] mb-4">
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
              <span className=" text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[1.3vw]">
                {method}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Checkout Button */}
      <Button
        customeclass=""
        variant="teal"
        title="Check Out"
        widthClass="w-[100%] "
        leftIcon={
          <RiShoppingBag3Fill
            size={20}
            fill="#ffff"
            className="2xl:w-10 2xl:h-10 2xl:relative 2xl:bottom-3 2xl:z-10 2xl:right-6"
            onClick={handleSubmit}
          />
        }
      />
    </div>
  );
}
