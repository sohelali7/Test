"use client";

import { Button, InputField } from "@/components";
import { useState } from "react";
import Image from "next/image";
import {
  EDeliveryMethod,
  EPaymentMethod,
  ICreateBillingResponseData,
  ICreatePaymentPayload,
  useCartStore,
  useCheckoutCreateBillingMutation,
  useCreatePaymentMutation,
  ICreatePaymentResponseData,
} from "@/services";
import { toast } from "react-toastify";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
// import { UnionIcon } from "@/features/icons";
import { RiShoppingBag3Fill } from "react-icons/ri";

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

export function OrderSummary({ info, address }: Props) {
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const router = useRouter();
  const { items, clearCart } = useCartStore();

  const orderData = items;

  const subtotal = orderData?.reduce(
    (acc, product) =>
      acc +
      Math.round(Number(product.price)) * Number(product.productQuantity || 1),
    0
  );

  // Total discount amount on all items
  const discountAmount = items.reduce((sum, item) => {
    const price = Number(item.price);
    const quantity = item.productQuantity || 1;
    const itemDiscountPercent = Number(item.discount) || 0;
    const itemSubtotal = price * quantity;
    const itemDiscount = (itemSubtotal * itemDiscountPercent) / 100;
    return sum + itemDiscount;
  }, 0);

  // Final total after both discounts
  const total = Math.round(subtotal - discountAmount);

  const handleCreateSuccess = (data: ICreateBillingResponseData) => {
    toast.success(data.message);
    router.push(
      `/thankyou?orderid=${data.data.orderNumber}&trackId=${data.data.id}`
    );
    clearCart();
  };

  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onCreatePayment, isPending: isPaymentPending } =
    useCreatePaymentMutation({
      onSuccessCallback: async (data: ICreatePaymentResponseData) => {
        if (data.sessionId && data.url) {
          try {
            // Create the order payload for after successful payment
            const orderPayload = {
              customerId: address?.id?.toString() || "",
              paymentMethod: "STRIPE" as "COD" | "STRIPE",
              deliveryMethod: info?.deliveryMethod || "STANDARD",
              orderNote: info?.orderNote || "",
              billingAddress: {
                firstName: info?.firstName || "",
                lastName: info?.lastName || "",
                email: info?.email || "",
                companyName: info?.companyName || "",
                phone: info?.phoneNumber?.toString() || "",
                addressLine1: info?.streetAddress || "",
                addressLine2: info?.shipToDifferentAddress || "",
                country: info?.country || "",
                state: info?.state || "",
                postalCode: info?.zipCode?.toString() || "",
              },
             
              orderItems: orderData.map((item) => ({
                quantity: item.quantity || 1,
                price: Math.round(Number(item.price)),
                productId: item.id,
                vendorId:
                  typeof item.vendorId === "string"
                    ? item.vendorId
                    : item.vendorId?.id || "",
              })),
            };

            // Store order payload in sessionStorage to use after payment success
            sessionStorage.setItem(
              "pendingOrder",
              JSON.stringify(orderPayload)
            );

            // Redirect to Stripe Checkout using the provided URL
            window.location.href = data.url;
          } catch (err) {
            console.error("Stripe error:", err);
            toast.error("Failed to process payment");
            router.push("/payment-failed");
          }
        } else {
          toast.error("Invalid payment response");
          router.push("/payment-failed");
        }
      },
      onErrorCallback: (err) => {
        console.error("Payment error:", err);
        toast.error(err.message || "Stripe Payment Error");
        router.push("/payment-failed");
      },
    });

  const { onCreateBilling, isPending } = useCheckoutCreateBillingMutation({
    onSuccessCallback: handleCreateSuccess,
    onErrorCallback: handleCreateError,
  });

  const handleSubmit = async () => {
    const payload = {
      customerId: address?.id?.toString() || "",
      paymentMethod: (paymentMethod as "COD" | "STRIPE") || "COD",
      deliveryMethod: info?.deliveryMethod || "STANDARD",
      orderNote: info?.orderNote || "",
      billingAddress: {
        firstName: info?.firstName || "",
        lastName: info?.lastName || "",
        email: info?.email || "",
        companyName: info?.companyName || "",
        phone: info?.phoneNumber?.toString() || "",
        addressLine1: info?.streetAddress || "",
        addressLine2: info?.shipToDifferentAddress || "",
        country: info?.country || "",
        state: info?.state || "",
        postalCode: info?.zipCode?.toString() || "",
      },
      orderItems: orderData.map((item) => ({
        quantity: item.quantity,
        price: Math.round(Number(item.price)),
        productId: item.id,
        vendorId:
          typeof item.vendorId === "string"
            ? item.vendorId
            : item.vendorId?.id || "",
      })),
    };

    if (paymentMethod === "COD") {
      onCreateBilling(payload);
    } else if (paymentMethod === "STRIPE") {
      const stripePayload: ICreatePaymentPayload = {
        items: orderData.map((item) => ({
          price: Math.round(Number(item.price)),
          quantity: item.productQuantity || 1,
          name: item.name || "Product",
          description: item.description || "Product description",
        })),
        metadata: {
          userId: address?.id || "",
          paymentMethod: EPaymentMethod.STRIPE,
          deliveryMethod:
            EDeliveryMethod[
              info?.deliveryMethod as keyof typeof EDeliveryMethod
            ] || EDeliveryMethod.STANDARD,
          message: info?.orderNote || "",
          customerEmail: info?.email || "",
        },
        successUrl: `${window.location.origin}/payment-success`,
        cancelUrl: `${window.location.origin}/checkout-cart`,
      };
      onCreatePayment(stripePayload);
    }
  };

  return (
    <div className="p-4 2xl:p-[1vw] rounded-lg 2xl:rounded-[0.5vw] border border-gray-300">
      <h2 className=" text-[1rem] 2xl:text-[1.5vw] 2xl:leading-[1vw] 2xl:my-[1.5vw]">
        Order Summary
      </h2>
      <div className="space-y-2 2xl:space-y-[0.5vw]">
        {items?.map((item) => (
          <div
            key={item.id}
            className="flex justify-between md:justify-start items-center "
          >
            <div className=" w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]">
              <Image
                src={
                  Array.isArray(item?.gallery) ? item.gallery[0] : item.gallery
                }
                alt={item?.name}
                width={200}
                height={100}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex md:flex-row flex-col md:justify-between md:items-end justify-end items-end  md:w-full ">
              <div className="flex justify-start items-center md:mr-[5.25rem] lg:mr-[0.8rem] text-wrap md:text-nowrap text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[1vw] font-semibold gap-2 2xl:gap-[0.5vw]">
                <span>
                  {item?.name?.length > 18
                    ? `${item.name.substring(0, 15)}...`
                    : item.name}
                </span>
                x <span>{item?.productQuantity}</span>
              </div>

              <div className="flex justify-center items-center font-semibold text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[1vw]">
                AED {Number(item.price).toFixed(2)}
              </div>
            </div>
          </div>
        ))}
        <hr />
        <div className="flex justify-between">
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ">
            Subtotal:
          </span>
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw]">
            AED {subtotal?.toFixed(2)}
          </span>
        </div>
        <hr />
        <div className="flex justify-between text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw]">
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw]">
            Discount
          </span>
          <span>- AED {discountAmount?.toFixed(2)}</span>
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
          <span>AED {total?.toFixed(2)}</span>
        </div>
      </div>
      <hr />
      <div className="mt-4 2xl:mt-[1vw]">
        <h3 className="text-lg text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] mb-4 2xl:mb-[1vw]">
          Payment Method
        </h3>
        <div>
          {paymentMethods.map((method) => (
            <div
              key={method}
              className="flex flex-row items-center space-x-2 2xl:space-x-[0.5vw] 2xl:ml-[0.2vw]  "
            >
              <InputField
                type="radio"
                name="payment"
                value={method}
                checked={paymentMethod === method}
                onChange={() => setPaymentMethod(method)}
                customClassName=" w-5 h-5 2xl:w-[1.3vw] 2xl:h-[1.3vw] accent-green  "
              />
              <span className=" text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[1.3vw]">
                {method === "STRIPE" ? "Pay Online" : method}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="pt-4 2xl:pt-[1vw]">
        <Button
          customeclass=""
          variant="teal"
          title="Check Out"
          onClick={() => handleSubmit()}
          widthClass="w-[100%] "
          disabled={isPending || isPaymentPending}
          leftIcon={
            <RiShoppingBag3Fill
              fill="#ffff"
              className=" w-8 h-8 2xl:w-10 2xl:h-10 2xl:relative 2xl:bottom-3 2xl:z-10 2xl:right-6"
            />
          }
        />
      </div>
    </div>
  );
}
