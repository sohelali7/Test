"use client";

// Interface defining the props for the CartSummary component.
interface CartSummaryProps {
  /** The subtotal amount of all products in the cart. */
  subtotal: number;
  /** The discount percentage applied to the subtotal. */
  discount: number;
  /** The total amount after applying the discount. */
  total: number;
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
  subtotal,
  discount,
  total,
}: CartSummaryProps) {
  // const router = useRouter();

  // const handleNavigation = () => {
  //   router.push("./");
  // };

  return (
    <div className="w-full p-4 bg-white">
      <div className="mt-4 flex justify-between">
        <div className="border-r pr-3">
          <p className="font-semibold">ORDER ID:</p>
          <p>#4152</p>
        </div>
        <div>
          <p className="font-semibold">PAYMENT METHOD:</p>
          <p>Credit Card</p>
        </div>
      </div>
      <h2 className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] mb-[1rem] 2xl:my-[2vw]">
        Cart Total
      </h2>

      {/* Display Subtotal */}
      <p className="flex justify-between ">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]">
          Subtotal:
        </span>
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold">
          ${subtotal.toFixed(2)}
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
            - ${(subtotal * discount).toFixed(2)}
          </span>
        </p>
      )}

      {/* Display Total */}
      <p className="flex justify-between mt-2">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]">
          Total:
        </span>
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold ">
          ${total.toFixed(2)}
        </span>
      </p>
    </div>
  );
}
