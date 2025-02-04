"use client";

import { Button } from "@/components";
// import { useRouter } from "next/navigation";

interface CartSummaryProps {
  subtotal: number;
  discount: number;
  total: number;
}

export function ProductTotalPayment({
  subtotal,
  discount,
  total,
}: CartSummaryProps): JSX.Element {
  // const router = useRouter();

  // const handleNavigation = () => {
  //   router.push("./");
  // };
  return (
    <div className="w-full md:w-1/3 border-2  border-lightGray p-4 rounded-lg  bg-white">
      <h2 className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold mb-[1rem] 2xl:my-[2vw]">
        Cart Total
      </h2>

      <p className="flex justify-between ">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]">
          Subtotal:
        </span>{" "}
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold">
          ${subtotal.toFixed(2)}
        </span>
      </p>
      <p className="flex justify-between border border-x-0 border-lightGray my-[0.75rem] ">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] my-[0.75rem]">
          Shipping:
        </span>{" "}
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold my-[0.75rem]">
          Free
        </span>
      </p>
      {discount > 0 && (
        <p className="flex justify-between text-green-600">
          <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]">
            Discount:
          </span>{" "}
          <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold ">
            - ${(subtotal * discount).toFixed(2)}
          </span>
        </p>
      )}
      <p className="flex justify-between mt-2">
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw]">
          Total:
        </span>{" "}
        <span className="text-[1.2rem] 2xl:text-[1.5vw] 2xl:leading-[2vw] font-semibold ">${total.toFixed(2)}</span>
      </p>
      <Button
        variant="teal"
        title="Check out"
        widthClass="w-full p-2 mt-4 2xl:mt-[3vw]"
        // onClick={handleNavigation}
      />
    </div>
  );
}
