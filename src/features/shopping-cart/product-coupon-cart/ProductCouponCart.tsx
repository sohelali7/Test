import { Button, InputField } from "@/components";
import React from "react";

type CouponSectionProps = {
  coupon: string;
  setCoupon: (coupon: string) => void;
  applyCoupon: () => void;
};

export const ProductCouponCart: React.FC<CouponSectionProps> = ({
  coupon,
  setCoupon,
  applyCoupon,
}) => {
  return (
    <div className="mt-4 flex gap-2">
      <div className="w-[85%]">
        <InputField
          name=""
          placeholder="Enter coupon code"
          type="text"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          customClassName="2xl:h-[2.8vw] mb-1 "
        />
      </div>
      <div className="2xl:mb-[1vw] mt-[0.4rem]">
        <Button onClick={applyCoupon} variant="teal" title="Apply Coupon" />
      </div>
    </div>
  );
};
