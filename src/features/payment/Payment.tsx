"use client";

import { useSearchParams } from "next/navigation";
import { OrderPayment } from "./order-payment";
import { Loader2 } from "lucide-react"; // loader icon

export function Payment() {
  const orderid = useSearchParams().get("orderid");
  const trackId = useSearchParams().get("trackId");

  const isLoading = !orderid || !trackId;

  return (
    <div className="flex flex-col items-center justify-center px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw] mt-5">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-[50vh]">
          <Loader2 className="w-10 h-10 animate-spin text-green-500" />
          <p className="mt-2 text-gray-500">Please Wait...</p>
        </div>
      ) : (
        <OrderPayment orderid={orderid} trackId={trackId} />
      )}
    </div>
  );
}
