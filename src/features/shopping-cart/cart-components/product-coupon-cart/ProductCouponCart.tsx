import { Button, InputField } from "@/components";
import React from "react";

/**
 * Props for the ProductCouponCart component.
 */
type CouponSectionProps = {
  /** The current coupon code entered by the user. */
  coupon: string;
  /** Function to update the coupon state. */
  setCoupon: (coupon: string) => void;
  /** Function to apply the coupon discount. */
  applyCoupon: () => void;
};

/**
 * ProductCouponCart component allows users to enter and apply a coupon code.
 * 
 * @param {string} coupon - The entered coupon code.
 * @param {(coupon: string) => void} setCoupon - Function to update the coupon code.
 * @param {() => void} applyCoupon - Function to apply the discount.
 * 
 * @returns JSX.Element representing the coupon input section.
 */
export const ProductCouponCart: React.FC<CouponSectionProps> = ({
  coupon,
  setCoupon,
  applyCoupon,
}): JSX.Element => {
  return (
    <div className="mt-4 flex gap-2">
      
      {/* Input field for entering the coupon code */}
      <div className="w-[85%]">
        <InputField
          name=""
          placeholder="Enter coupon code"
          type="text"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          customClassName="2xl:h-[2.8vw] mb-1"
        />
      </div>

      {/* Apply coupon button */}
      <div className="2xl:mb-[1vw] mt-[0.4rem]">
        <Button onClick={applyCoupon} variant="teal" title="Apply Coupon" />
      </div>

    </div>
  );
};
