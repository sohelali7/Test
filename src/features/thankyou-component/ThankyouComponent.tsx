"use client";

import { FailedPayment } from "./failed-payment";
import { OrderPayment } from "./order-payment";

export function ThankyouComponent() {
  return (
    <div className="flex flex-col items-center justify-center px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw] mt-5">
      <OrderPayment />
      <FailedPayment />
    </div>
  );
}
