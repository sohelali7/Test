"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components";
import { PaymentIcon } from "@/features/icons";
import { useCheckoutCreateBillingMutation, useCartStore } from "@/services";
import { toast } from "react-toastify";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
interface OrderPaymentProps {
  orderid: string | null;
  trackId: string | null;
}
export function OrderPayment({ orderid, trackId }: OrderPaymentProps) {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const { clearCart } = useCartStore();

  const { onCreateBilling } = useCheckoutCreateBillingMutation({
    onSuccessCallback: (data) => {
      toast.success(data.message);
      // Clear the pending order from sessionStorage
      sessionStorage.removeItem("pendingOrder");
      // Clear the cart after successful order creation
      clearCart();
      setIsProcessing(false);
    },
    onErrorCallback: (error: IApiError) => {
      toast.error(error.message);
      // Clear the pending order from sessionStorage
      sessionStorage.removeItem("pendingOrder");
      setIsProcessing(false);
    },
  });

  useEffect(() => {
    const processPendingOrder = async () => {
      try {
        // Check if there's a pending order from Stripe payment
        const pendingOrderStr = sessionStorage.getItem("pendingOrder");

        if (pendingOrderStr) {
          setIsProcessing(true);
          const pendingOrder = JSON.parse(pendingOrderStr);

          // Create the order
          onCreateBilling(pendingOrder);
        }
      } catch (error) {
        console.error("Error processing pending order:", error);
        toast.error("Failed to process order");
        sessionStorage.removeItem("pendingOrder");
        setIsProcessing(false);
      }
    };

    processPendingOrder();
  }, [onCreateBilling]);

  const handleNavigate = (trackId: string | null) => {
    if (trackId) {
      router.push(`/customer/order-history/${trackId}`);
    } else {
      toast.error("Invalid tracking ID");
    }
  };

  return (
    <div className="flex justify-center items-center bg-gray-100 p-4 2xl:p-[1vw]">
      <div className="bg-white p-6 2xl:p-[1.5vw] text-center w-full">
        <div className="flex justify-center items-center mb-4">
          <PaymentIcon customSize="text-2xl  w-[5rem] h-[5rem] 2xl:w-[6vw] 2xl:h-[5vw]" />
        </div>
        <h2 className="text-[1.3rem] 2xl:text-[1.4vw] 2xl:leading-[2vw] font-bold text-gray-800 2xl:text-nowrap ">
          {isProcessing
            ? "Processing Your Order..."
            : "Thank You For Your Order!"}
        </h2>

        <div className="mt-2">
          {isProcessing ? (
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-limeGreen mb-2"></div>
              <p className="text-gray-600 text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
                Creating your order...
              </p>
            </div>
          ) : (
            <>
              <p className="text-black md:text-nowrap text-[1rem] 2xl:text-[1.2vw] 2xl:leading-[2vw]">
                Your order
                <span className="text-customLightPurple font-medium 2xl:px-3 px-1 ">
                  {orderid}
                </span>
                has been placed successfully!
              </p>
              <p className="text-black text-[1rem] 2xl:text-[1.2vw] 2xl:leading-[2vw] 2xl:text-nowrap ">
                your order estimated delivery time is 24 hrs
              </p>
            </>
          )}
        </div>

        {!isProcessing && (
          <Button
            customeclass=""
            variant="teal"
            title={
              trackId && trackId !== "false" ? "Track Order" : "Back to Shop"
            }
            widthClass="w-[50%] mx-auto flex justify-center mt-3"
            onClick={() =>
              trackId && trackId !== "false"
                ? handleNavigate(trackId)
                : router.push("/")
            }
          />
        )}
      </div>
    </div>
  );
}
