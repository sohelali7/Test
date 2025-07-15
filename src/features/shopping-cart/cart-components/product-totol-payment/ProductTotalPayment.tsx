"use client";

import { Button } from "@/components";
import { useAuthStore } from "@/services";
// import { useCartStore } from "@/services";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
// import { useEffect } from "react";

// Interface defining the props for the CartSummary component.
interface CartSummaryProps {
  /** The subtotal amount of all products in the cart. */
  subtotal: number;
  /** The discount percentage applied to the subtotal. */
  discount: number;
  /** The total amount after applying the discount. */
  total: number;
  productId: string | null;
}

/**
 * ProductTotalPayment component displays the summary of the shopping cart,
 * including subtotal, shipping, discount (if any), and total amount.
 *
 * @param {number} subtotal - The subtotal of all products.
 * @param {number} discount - The discount percentage applied to the subtotal.
 * @param {number} total - The total amount after discount.
 *
 * @returns JSX.Element representing the cart summary and checkout button.
 */
export function ProductTotalPayment({
  subtotal,
  discount,
  total,
}:
CartSummaryProps): JSX.Element {
  const router = useRouter();
  const { activeSession } = useAuthStore();


  const handleNavigation = () => {
    if (!activeSession) {
      console.log("activeSession",activeSession);

      toast.warning("Please log in to add items to your cart.");
      return router.push("/sign-in/customer");
    }
    router.push("/checkout-cart");
  };


  return (
    <div className="w-full md:w-1/3 border-2  border-lightGray p-4 rounded-lg  bg-white">
      <h2 className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] mb-[1rem] 2xl:my-[2vw]">
        Cart Total
      </h2>

      {/* Display Subtotal */}
      <p className="flex justify-between ">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]">
          Subtotal:
        </span>
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold">
          AED {subtotal.toFixed(2)}
        </span>
      </p>

      {/* Display Shipping Fee */}
      <p className="flex justify-between border border-x-0 border-lightGray my-[0.75rem] ">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] my-[0.75rem]">
          Shipping:
        </span>
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold my-[0.75rem]">
          Free
        </span>
      </p>

      {/* Display Discount if applicable */}
      {discount > 0 && (
        <p className="flex justify-between text-green-600">
          <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]">
            Discount:
          </span>
          <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold ">
            - AED {discount.toFixed(2)}
          </span>
        </p>
      )}

      {/* Display Total */}
      <p className="flex justify-between mt-2">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]">
          Total:
        </span>
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold ">
          AED {total.toFixed(2)}
        </span>
      </p>

      {/* Checkout Button */}
      <Button
        customeclass=""
        variant="teal"
        title="Check outtt"
        widthClass="w-full p-2 mt-4 2xl:mt-[3vw]"
        onClick={handleNavigation}
      />
    </div>
  );
}
