// import { HeadingTitle } from "@/components";
import { BillingInformation } from "./billing-information";
import { OrderSummary } from "./order-summary";
import { SavedAddress } from "./saved-address";

export function CheckoutCart() {
     return (
    <div className="  p-4 md:p-10 flex justify-center">
        {/* <HeadingTitle title="Checkout" /> */}
      <div className=" w-full ">
        <h1 className="text-2xl font-semibold mb-4">Checkout</h1>
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left Section (Address & Billing) */}
          <div className="flex-1 space-y-6">
            <SavedAddress/>
            <BillingInformation />
          </div>

          {/* Right Section (Order Summary) */}
          <div className="w-full md:w-1/3">
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
};