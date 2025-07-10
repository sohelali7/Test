"use client";

// import { FailedPayment } from "./failed-payment";
import { useSearchParams } from "next/navigation";
import { OrderPayment } from "./order-payment";
   
export function Payment() {
  const orderid = useSearchParams().get("orderid");
  const trackId = useSearchParams().get("trackId");

  return (
    <div
      className="flex flex-col items-center justify-center 
    px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw] mt-5"
    >
      <OrderPayment orderid={orderid || ""} trackId={trackId || ""} />
      {/* <FailedPayment /> */}
    </div>
  );
}
