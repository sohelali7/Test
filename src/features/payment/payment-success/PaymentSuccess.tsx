"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCheckoutCreateBillingMutation, useCartStore, useCreateAddBookingMutation } from "@/services";
import { toast } from "react-toastify";
import { IApiError } from "@/utils";

export function PaymentSuccess() {
  const router = useRouter();
  const { clearCart } = useCartStore();

  const { onCreateBilling } = useCheckoutCreateBillingMutation({
    onSuccessCallback: (data) => {
      toast.success(data.message);
      // Clear the pending order from sessionStorage
      sessionStorage.removeItem('pendingOrder');
      // Clear the cart after successful order creation
      clearCart();
      router.push("/thankyou");
    },
    onErrorCallback: (error: IApiError) => {
      toast.error(error.message);
      // Clear the pending order from sessionStorage
      sessionStorage.removeItem('pendingOrder');
      router.push("/payment-failed");
    },
  });

  const { onCreateBooking } = useCreateAddBookingMutation({
    onSuccessCallback: (data) => {
      toast.success(data.message);
      sessionStorage.removeItem('pendingBooking');
      clearCart();
      router.push("/thankyou");
    },
    onErrorCallback: (error: IApiError) => {
      toast.error(error.message);
      sessionStorage.removeItem('pendingBooking');
      router.push("/payment-failed");
    },
  });

  useEffect(() => {
    const processPaymentSuccess = async () => {
      // 1. Try product order first
      const pendingOrderStr = sessionStorage.getItem('pendingOrder');
      if (pendingOrderStr) {
        const pendingOrder = JSON.parse(pendingOrderStr);
        onCreateBilling(pendingOrder);
        return;
      }
      // 2. Try service booking
      const pendingBookingStr = sessionStorage.getItem('pendingBooking');
      if (pendingBookingStr) {
        const pendingBooking = JSON.parse(pendingBookingStr);
        onCreateBooking(pendingBooking);
        return;
      }
      // 3. If neither found
      toast.error("No pending order or booking found");
      router.push("/checkout-cart");
    };
    processPaymentSuccess();
  }, [onCreateBilling, onCreateBooking, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6 text-center">
        <div className="mb-4">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
        <h2 className="text-lg font-medium text-gray-900 mb-2">
          Payment Successful!
        </h2>
    
        <p className="text-sm text-gray-600 mb-4">
  Your payment has been processed successfully. We&apos;re now creating your order...
</p>

        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
        </div>
      </div>
    </div>
  );
} 