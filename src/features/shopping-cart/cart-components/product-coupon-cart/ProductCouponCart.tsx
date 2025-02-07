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
    <div>
      <div className="mt-4 p-[1rem] flex flex-col md:flex-row  border border-gray rounded-lg justify-center items-center  ">
        <h2 className="pr-3 text-[1rem] 2xl:text-[1.3vw] font-semibold 2xl:mb-[1vw] ">Coupon Code </h2>

        {/* Input field for entering the coupon code */}
        <div className="w-[70%] mt-[1rem] ">
          <InputField
            name=""
            placeholder="Enter coupon code"
            type="text"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            customClassName="2xl:h-[3vw] h-[3rem] "
          />
        </div>

        <div className="2xl:mb-[1vw]  ">
          <Button onClick={applyCoupon} variant="CustomBtn" title="Apply Coupon" heightClass="2xl:h-[3vw] h-[3rem]" />
        </div>
        {/* Apply coupon button */}
      </div>
    </div>
  );
};
