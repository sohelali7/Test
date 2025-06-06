"use client";

import { Button, InputField } from "@/components";
import { useState } from "react";
import { RiShoppingBag3Fill } from "react-icons/ri";
// import { products } from "@/constants/product";
import Image from "next/image";
import {
  ICreateBillingResponseData,
  useAllCartListQuery,
  useCheckoutCreateBillingMutation,
} from "@/services";
import { toast } from "react-toastify";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
// import { useRouter } from "next/navigation";

type BillingFormInputs = {
  firstName: string;
  lastName: string;
  companyName: string;
  streetAddress: string;
  zipCode: number;
  email: string;
  phoneNumber: number;
  shipToDifferentAddress: string;
  message: string;
  country: string;
  state: string;
  deliveryMethod: string;
  orderNote: string;
};

interface Address {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}
const paymentMethods = ["COD", "STRIPE"];
type Props = {
  info?: BillingFormInputs | null;
  address: Address | null;
};

/**
 * OrderSummary component displays a summary of the order, including the list
 * of products, subtotal, shipping information, and total cost. It also allows
 * the user to select a payment method and proceed to checkout.
 *
 * @returns {JSX.Element} The order summary component.
 */
export function OrderSummary({ info, address }: Props) {
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const router = useRouter();

  const { isError, isLoading, data } = useAllCartListQuery();
  const hasNoData = !data?.cart;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const orderData = data?.cart;

  const subtotal = orderData?.reduce((acc, product) => acc + product.price, 0);

  const handleCreateSuccess = (data: ICreateBillingResponseData) => {
    toast.success(data.message);
  };

  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onCreateBilling } = useCheckoutCreateBillingMutation({
    onSuccessCallback: handleCreateSuccess,
    onErrorCallback: handleCreateError,
  });

  const handleSubmit = async () => {
    const payload = {
      customerId: address?.id?.toString() || "",
      paymentMethod: (paymentMethod as "COD" | "STRIPE") || "COD",
      deliveryMethod: info?.deliveryMethod || "STANDARD",

      billingAddress: {
        firstName: info?.firstName || "",
        lastName: info?.lastName || "",
        email: info?.email || "",
        phone: info?.phoneNumber?.toString() || "",
        addressLine1: info?.streetAddress || "",
        addressLine2: info?.shipToDifferentAddress || "", // optional
        country: info?.country || "",
        state: info?.state || "",
        postalCode: info?.zipCode?.toString() || "",
      },

      // message: info?.message || "",
      orderNote: info?.orderNote || "",
    };

    if (paymentMethod === "COD") {
      await onCreateBilling(payload);
      router.push("/thankyou");
    }
    //   //  Initiate Stripe payment flow (pseudo-code below)
    // else if (paymentMethod === "STRIPE") {
    //   const paymentSuccess = await handleStripePayment(payload.totalAmount);

    //     // Only send payload if Stripe payment is successful
    //   if (paymentSuccess) {
    //     onCreateBooking(payload);
    //   } else {
    //     console.error("Payment failed. Booking not created.");
    //   }
    // }
  };

  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading offers...</div>;
  }
  return (
    <div className="p-4 rounded-lg border border-gray-300">
      <h2 className=" text-[1rem] 2xl:text-[1.5vw] 2xl:leading-[1vw] 2xl:my-[1.5vw]">
        Order Summary
      </h2>
      <div className="space-y-2">
        {/* Product List */}
        {orderData?.map((item) => (
          <div
            key={item.id}
            className="flex justify-between md:justify-start items-center "
          >
            <div className=" w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]">
              <Image
                src={item.image}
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
                {item.productName} x{item.quantity}
              </div>
              <div className="flex justify-center items-center font-semibold text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[1vw]">
                ${item.price.toFixed(2)}
              </div>
            </div>
          </div>
        ))}

        <div className="flex justify-between">
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ">
            Subtotal:
          </span>
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw]">
            ${subtotal?.toFixed(2)}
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
          <span>${subtotal?.toFixed(2)}</span>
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
        onClick={() => handleSubmit()}
        widthClass="w-[100%] "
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
