import { useState } from "react";
import { Button, InputField } from "@/components";

/**
 * Props for the ProductCouponCart component.
 */
type CouponSectionProps = {
  /** Function to apply the coupon discount. */
  applyCoupon: (coupon: string) => void;
};

/**
 * ProductCouponCart component allows users to enter and apply a coupon code.
 *
 * @param {(coupon: string) => void} applyCoupon - Function to apply the discount.
 *
 * @returns JSX.Element representing the coupon input section.
 */
export const ProductCouponCart: React.FC<CouponSectionProps> = ({
  applyCoupon,
}): JSX.Element => {
  const [coupon, setCoupon] = useState<string>("");
  const [isApplied, setIsApplied] = useState<boolean>(false);

  const handleApplyCoupon = () => {
    if (coupon.trim() !== "") {
      applyCoupon(coupon);
      setIsApplied(true);
    }
  };

  const handleRemoveCoupon = () => {
    setCoupon("");
    setIsApplied(false);
    applyCoupon("");
  };

  return (
    <div>
      {!isApplied ? (
        // Coupon Input and Apply Button
        <div className="mt-4 2xl:mt-[1vw] p-4 2xl:p-[1vw] flex flex-col md:flex-row border border-lightGray rounded-lg 2xl:rounded-[0.5vw] justify-center items-center">
          <h2 className=" text-base 2xl:text-[1vw] font-semibold pr-4 2xl:pr-[1vw]">
            Coupon Code
          </h2>

          {/* Input field for entering the coupon code */}
          <div className="w-[64%]  ">
            <InputField
              name="coupon"
              placeholder="Enter code"
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              customClassName="h-12 2xl:h-[4vw] rounded-r-none 2xl:rounded-r-none  "
            />
          </div>

          {/* Apply coupon button */}
          <div className="pt-[0.3rem] 2xl:pt-[0.3vw] ">
            <Button
              customeclass=""
              onClick={handleApplyCoupon}
              variant="CouponBtn"
              title="Apply Coupon"
              heightClass="h-[3.2rem] w-[7rem] 2xl:h-[4vw] 2xl:w-[9vw] rounded-[0.2rem] 2xl:rounded-[0.2vw] "
            />
          </div>
        </div>
      ) : (
        // Coupon Applied - Show Remove Button Only
        <div className="mt-4 2xl:mt-[1vw] p-4 2xl:p-[1vw] flex flex-col md:flex-row border border-lightGray rounded-lg 2xl:rounded-[0.5vw] justify-center items-center">
          <span className="pr-3 2xl:pr-[0.75vw] text-[1rem] 2xl:text-[1vw] font-semibold ">
            Coupon Code
          </span>
          <div className="w-[70%] 2xl:h-[4vw] bg-gray pl-2 2xl:pl-[0.5vw] py-4 2xl:py-[1vw] border border-dashed border-gray-300 rounded-l 2xl:rounded-[0.25vw] ">
            <span className="text-black text-[1rem] 2xl:text-[1.1vw] flex items-center">
              {coupon}
            </span>
          </div>
          <Button
            customeclass=""
            onClick={handleRemoveCoupon}
            variant="CouponBtn"
            title="Remove"
            heightClass="h-[3.7rem] w-[7rem] 2xl:h-[3.7vw] 2xl:w-[7vw]"
          />
        </div>
      )}
    </div>
  );
};
