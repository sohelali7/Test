"use client";

import { Button, InputField } from "@/components";
import { useState } from "react";
// import { RiShoppingBag3Fill } from "react-icons/ri";
import Image from "next/image";
import {
  ICreateBookingPayload,
  ICreateBookingResponseData,
  IServiceData,
  IServiceItem,
  useCreateAddBookingMutation,
  useServiceStore,
  ICreatePaymentPayload,
  ICreatePaymentResponseData,
  useCreatePaymentMutation,
  EPaymentMethod,
  EDeliveryMethod,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const paymentMethods = ["COD", "STRIPE"];

interface Address {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}
type Props = {
  data: IServiceItem;
  products?: IServiceData;
  address: Address | null;
  billing: IServiceItem | null;
};

export function OrderSummary({ data, products, address, billing }: Props) {
  const router = useRouter();
  const { clearService } = useServiceStore();
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const matchedPackage =
    products?.subservices[0].packages.filter((pkg) =>
      data?.packages?.includes(pkg.id)
    ) || [];

  const totalServicePrice = matchedPackage?.reduce(
    (acc, curr) => acc + Number(curr?.price || 0),
    0
  );

  const packageID = matchedPackage?.map((items) => items?.id);

  const handleCreateSuccess = (data: ICreateBookingResponseData) => {
    toast.success(data.message);
    router.push(`/thankyou?orderid=${data.data.orderId}&trackId=false`);
    clearService();
  };

  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: isLoading, onCreateBooking } = useCreateAddBookingMutation(
    {
      onSuccessCallback: handleCreateSuccess,
      onErrorCallback: handleCreateError,
    }
  );

  const { onCreatePayment, isPending: isPaymentPending } =
    useCreatePaymentMutation({
      onSuccessCallback: async (data: ICreatePaymentResponseData) => {
        if (data.sessionId && data.url) {
          try {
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

  const handleSubmit = async () => {
    const payload: ICreateBookingPayload = {
      addServiceId: billing?.addServiceId || "",
      customerZipcode: billing?.customerZipcode || "",
      customerId: address?.id?.toString() || "",
      customerName: address?.name || "",
      customerEmail: address?.email || "",
      customerPhone: address?.phone || "",
      customerAddress: address?.address || "",

      serviceName: products?.serviceName || "",
      image: matchedPackage[0]?.image || "",

      orderDate: billing?.orderDate || "",
      arrivalTime: billing?.arrivalTime || "",
      serviceTime: matchedPackage[0]?.duration || "",

      numberOfBedrooms: billing?.numberOfBedrooms ?? 0,
      numberOfBathrooms: billing?.numberOfBathrooms ?? 0,
      frequency: billing?.frequency || "",
      note: billing?.note || "",
      status: billing?.status || "Pending",
      totalAmount: totalServicePrice || 0,
      subtotal: totalServicePrice || 0,
      paymentMethod: (paymentMethod as "COD" | "STRIPE") || "COD",
      packages: packageID ?? [],
      subservices: billing?.subservices ?? [],
    };

    if (paymentMethod === "COD") {
      onCreateBooking(payload);
    } else if (paymentMethod === "STRIPE") {
      // Save booking payload for after payment
      sessionStorage.setItem("pendingBooking", JSON.stringify(payload));
      const stripePayload: ICreatePaymentPayload = {
        items: matchedPackage.map((item) => ({
          price: Number(item.price),
          quantity: 1,
          name: item.name || "Service Package",
          description: item.description || "Service package description",
        })),
        metadata: {
          userId: address?.id || "",
          paymentMethod: EPaymentMethod.STRIPE,
          deliveryMethod: EDeliveryMethod.STANDARD,
          message: billing?.note || "",
          customerEmail: address?.email || "",
        },
        successUrl: `${window.location.origin}/payment-success`,
        cancelUrl: `${window.location.origin}/service-checkout-cart`,
      };
      onCreatePayment(stripePayload);
    }
  };

  const frequency = billing?.frequency || "One-time";

  const frequencyMultiplier =
    frequency === "Weekly" ? 4 : frequency === "Bi-weekly" ? 2 : 1; // One-time & Monthly = 1

  const frequencyTotal = frequencyMultiplier * (totalServicePrice || 0);
  return (
    <div className="p-4 rounded-lg border border-gray-300">
      <h2 className=" text-[1rem] 2xl:text-[1.5vw] 2xl:leading-[1vw] 2xl:my-[1.5vw]">
        Order Summary
      </h2>

      {/* Show matched service package */}
      {matchedPackage?.map((item) => {
        return (
          <div className="flex justify-between items-center mb-4" key={item.id}>
            <div className="flex flex-row justify-between items-center space-x-4 w-full">
              <div className="w-[6rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={200}
                  height={100}
                  className="object-contain w-full h-full"
                />
              </div>

              <h3 className="font-semibold text-[0.98rem] 2xl:text-[1.3vw]">
                {item.name}
              </h3>

              <p className="text-[1rem] 2xl:text-[1.2vw] text-black font-semibold">
                AED{Number(item?.price)?.toFixed(2)}
              </p>
            </div>
          </div>
        );
      })}

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] text-black font-semibold">
            Subtotal:
          </span>
          <span className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] text-black font-semibold">
            AED {Number(totalServicePrice).toFixed(2)}
          </span>
        </div>

        {/* Frequency Based Multiplier Display */}
        <div className="flex justify-between">
          <span className="text-[1rem]  2xl:text-[1.2vw] capitalize text-black font-semibold">
            {frequency}:
            <span className="pl-[3rem]">
              {frequencyMultiplier} × {Number(totalServicePrice).toFixed(2)}
            </span>
          </span>
          <span className="text-[1rem]  2xl:text-[1.2vw] text-black font-semibold">
            AED {frequencyTotal.toFixed(2)}
          </span>
        </div>

        <hr />
        <div className="flex justify-between text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] font-bold">
          <span className="font-bold">Total:</span>
          <span> AED {frequencyTotal.toFixed(2)}</span>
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
                {method === "STRIPE" ? "Pay Online" : method}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Checkout Button */}
      <Button
        customeclass=""
        variant="teal"
        title="Pay Now"
        widthClass="w-[100%] "
        onClick={() => handleSubmit()}
        disabled={isLoading || isPaymentPending}
        // leftIcon={
        //   <RiShoppingBag3Fill
        //     size={20}
        //     fill="#ffff"
        //     className="2xl:w-10 2xl:h-10 2xl:relative 2xl:bottom-3 2xl:z-10 2xl:right-6"
        //   />
        // }
      />
    </div>
  );
}
