"use client";

import { Button, InputField } from "@/components";
import { useState } from "react";
import { RiShoppingBag3Fill } from "react-icons/ri";
import Image from "next/image";
import {
  ICreateBookingPayload,
  ICreateBookingResponseData,
  IServiceData,
  IServiceItem,
  useCreateAddBookingMutation,
  // useServiceStore,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";

const paymentMethods = ["COD", "STRIPE"];

interface Address {
  id: string;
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
  // const { clearService } = useServiceStore();
  const [paymentMethod, setPaymentMethod] = useState("COD");

  //  data use karna hai matchedPackage se fetch kara kr

  // const matchedPackage =
  //   products?.subservices.flatMap((sub) =>
  //     sub.packages.filter((pkg) => data?.packages?.includes(pkg.id))
  //   ) || [];

  const matchedPackage = products?.subservices[0].packages.find((pkg) =>
    data?.packages?.includes(pkg.id)
  );
  const servicePrice = matchedPackage ? Number(matchedPackage.price) : 0;
  console.log("matchedPackage:::", matchedPackage?.id);
  console.log("OrderSummary:address::", matchedPackage);
  console.log("OrderSummary:products::", products);

  const handleCreateSuccess = (data: ICreateBookingResponseData) => {
    toast.success(data.message);
  };
  
  const handleCreateError = (error: IApiError) => {
    console.error("Error creating product:", error);
    toast.error(error.message);
  };

  const {
    //  onCreateBooking
  } = useCreateAddBookingMutation({
    onSuccessCallback: handleCreateSuccess,
    onErrorCallback: handleCreateError,
  });

  const handleSubmit = (id: string) => {
    const payload: ICreateBookingPayload = {
      addServiceId: billing?.addServiceId || "",

      customerZipcode: billing?.customerZipcode || "",
      customerId: address?.id?.toString() || "",
      customerName: address?.name || "",
      customerEmail: billing?.customerEmail || "",
      customerPhone: address?.phone || "",
      customerAddress: address?.address || "",

      serviceName: products?.serviceName || "",
      image: matchedPackage?.image || "",

      orderDate: billing?.orderDate || "",
      arrivalTime: billing?.arrivalTime || "",
      serviceTime: matchedPackage?.duration || "",

      numberOfBedrooms: billing?.numberOfBedrooms ?? 0,
      numberOfBathrooms: billing?.numberOfBathrooms ?? 0,
      frequency: billing?.frequency || "",
      note: billing?.note || "",

      status: billing?.status || "PENDING",

      totalAmount:
        typeof matchedPackage?.price === "number" ? matchedPackage.price : 0,
      subtotal:
        typeof matchedPackage?.price === "number" ? matchedPackage.price : 0,

      paymentMethod: (paymentMethod as "COD" | "STRIPE") || "COD",

      packages: matchedPackage?.id ? [matchedPackage.id] : [],
      subservices: billing?.subservices ?? [],
    };

    // onCreateBooking(payload);
    console.log("handleSubmit:::", payload, id);
  };

  return (
    <div className="p-4 rounded-lg border border-gray-300">
      <h2 className=" text-[1rem] 2xl:text-[1.5vw] 2xl:leading-[1vw] 2xl:my-[1.5vw]">
        Order Summary
      </h2>

      {/* Show matched service package */}
      {matchedPackage && (
        <div className="flex justify-between items-center mb-4">
          <div className="flex flex-row justify-between items-center space-x-4">
            <div className="w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]">
              <Image
                src={matchedPackage.image}
                alt={matchedPackage.name}
                width={200}
                height={100}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex flex-row items-center space-x-4">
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
        onClick={() => handleSubmit(matchedPackage?.id || "")}
        leftIcon={
          <RiShoppingBag3Fill
            size={20}
            fill="#ffff"
            className="2xl:w-10 2xl:h-10 2xl:relative 2xl:bottom-3 2xl:z-10 2xl:right-6"
          />
        }
      />
    </div>
  );
}
