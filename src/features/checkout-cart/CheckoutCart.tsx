// import { HeadingTitle } from "@/components";
import { HeadingTitle } from "@/components";
import { BillingInformation } from "./billing-information";
import { OrderSummary } from "./order-summary";
import { SavedAddress } from "./saved-address";

export function CheckoutCart() {
  return (
    <div className=" px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* <HeadingTitle title="Checkout" /> */}
      <div className="flex justify-center items-center w-full ">
        <HeadingTitle title="Checkout -" subtitle="Checkout" products={false}  />
      </div>

      <div className=" w-full">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Section (Address & Billing) */}
          <div className="flex-1 space-y-6">
            <SavedAddress />
            <BillingInformation />
          </div>

          {/* Right Section (Order Summary) */}
          <div className="md:w-full lg:w-[35%] mb-3">
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
