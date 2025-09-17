"use client";

import { TgetOrderDetailResponseData } from "@/services";

// Interface defining the props for the CartSummary component.
interface CartSummaryProps {
  /** The subtotal amount of all products in the cart. */
  subtotal: number;
  /** The discount percentage applied to the subtotal. */
  discount: number;
  /** The total amount after applying the discount. */
  total: number;
  data: TgetOrderDetailResponseData;
}

/**
 * ProductTotalPayment component displays the summary of the shopping cart,
 * including subtotal, shipping, discount (if any), and total amount.
 *
 * @param {number} subtotal - The subtotal of all products.
 * @param {number} discount - The discount percentage applied to the subtotal.
 * @param {number} total - The total amount after discount.

 */
export function OrderTotalPayment({
  data,
  subtotal,
  discount,
  total,
}: CartSummaryProps) {
  // const router = useRouter();

  // const handleNavigation = () => {
  //   router.push("./");
  // };

  return (
    <div className="w-full md:px-4 bg-white">
      <div className="mt-4 flex justify-between border-b 2xl:border-b">
        <div className="flex justify-center flex-col items-start gap-1 p-2 2xl:gap-[0.25vw] 2xl:p-[0.5vw]">
          <p className="text-priceColor font-medium text-nowrap text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw]">
            ORDER ID:
          </p>
          <p className=" font-semibold text-[1rem] 2xl:text-[1.2vw] 2xl:leading-[2vw]">
            #{data.orderNumber}
          </p>
        </div>
        <div className="border-r" />
        <div className="flex justify-center flex-col items-start gap-1 p-2 2xl:gap-[0.25vw] 2xl:p-[0.5vw]">
          <p className="text-priceColor font-medium text-wrap md:text-nowrap text-[1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw]">
            PAYMENT METHOD:
          </p>
          <p className="font-semibold text-[1rem] 2xl:text-[1.2vw] 2xl:leading-[2vw]">
            {data.paymentMethod}
          </p>
        </div>
      </div>

      {/* Display Subtotal */}
      <p className="flex justify-between ">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[3vw]">
          Subtotal:
        </span>
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[3vw] font-semibold">
          AED{subtotal.toFixed(2)}
        </span>
      </p>

      {/* Display Shipping Fee */}
      <p className="flex justify-between border border-x-0 border-lightGray my-[0.75rem] ">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[3vw] flex justify-center items-center p-2 2xl:p-[0.5vw]">
          Shipping:
        </span>
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[3vw] font-semibold flex justify-center items-center p-2 2xl:p-[0.5vw]">
          Free
        </span>
      </p>

      {/* Display Discount if applicable */}
      {discount > 0 && (
        <p className="flex justify-between text-limeGreen">
          <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[3vw]">
            Discount:
          </span>
          <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[3vw] font-semibold ">
            - AED{(subtotal * discount).toFixed(2)}
          </span>
        </p>
      )}

      {/* Display Total */}
      <p className="flex justify-between">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]">
          Total:
        </span>
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold text-customLightPurple ">
          AED{total.toFixed(2)}
        </span>
      </p>
    </div>
  );
}
