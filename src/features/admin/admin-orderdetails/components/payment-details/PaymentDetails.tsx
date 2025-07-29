import { IconRegistry } from "@/constants";
import { TVendorgetOrderHistroyDetailResponseData } from "@/services";

interface CustomerDetailsProps {
  customerdata: TVendorgetOrderHistroyDetailResponseData;
}
//payment details component
export function PaymentDetails({ customerdata }: CustomerDetailsProps) {
  if (!customerdata) {
    return null;
  }

  return (
    <section>
      {/* heading title */}
      <h1 className="text-[1.2rem] 2xl:text-[1.4vw] font-bold my-[1rem] 2xl:my-[1.2vw]">
        Payment Details
      </h1>
      {/* payment details */}
      <div className="bg-white rounded-lg shadow-md p-5 2xl:p-[1.25vw]">
        <div className="flex flex-col gap-[1rem] 2xl:gap-[1vw]">
          <p className="text-[1rem] 2xl:text-[1.2vw] flex flex-col gap-[0.5rem] 2xl:gap-[0.5vw]">
            Payment Method
            <span
              className="font-bold flex items-center gap-[0.5rem] 
          2xl:gap-[0.5vw]"
            >
              <IconRegistry.CreditCardIcon
                customSize="w-[1.5rem] 
          2xl:w-[1.5vw]"
              />
              {customerdata?.paymentMethod}
            </span>
          </p>
          <p className="text-[1rem] 2xl:text-[1.2vw]">
            Payment Status:
            <span
              className={`${
                customerdata.paymentStatus === "PENDING"
                  ? "text-lightOrange"
                  : "text-limeGreen"
              } font-semibold`}
            >
              {customerdata.paymentStatus}
            </span>
          </p>
          <p className="text-[1rem] 2xl:text-[1.2vw]">
            Transaction ID :
            <span className="text-black font-bold">
              {customerdata.transactionId}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
