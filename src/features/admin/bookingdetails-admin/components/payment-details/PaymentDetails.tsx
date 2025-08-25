import { IconRegistry } from "@/constants";
import { ShopIcon } from "@/features/icons";
import { TAdminGetBookingDetailsResponseData } from "@/services";

//interface for booking prop data
interface IBookingDetailsProps {
  data: TAdminGetBookingDetailsResponseData;
}

//payment details component
export function PaymentDetails({ data }: IBookingDetailsProps) {
  return (
    <section>
      {/* heading title */}
      <h1 className="text-[1.2rem] 2xl:text-[1.4vw] font-bold my-[1rem] 2xl:my-[1.2vw]">
        Payment Details
      </h1>
      {/* payment details */}
      <div className="bg-white rounded-lg shadow-md p-5 ">
        <div className="flex flex-col gap-[1rem] 2xl:gap-[1vw]">
          <div className="flex justify-between ">
            <div>
              <p className="text-[1rem] 2xl:text-[1.2vw] flex flex-col gap-[0.5rem] 2xl:gap-[0.5vw]">
                Payment Method{" "}
                <span className="font-bold flex items-center gap-[0.5rem] 2xl:gap-[0.5vw]">
                  <IconRegistry.CreditCardIcon customSize="w-[1.5rem] 2xl:w-[1.5vw]" />{" "}
                  {data?.paymentMethod}
                </span>
              </p>
            </div>
            <div className="flex flex-row w-[20rem] bg-mediumGray items-center ">
              <div className="w-10 h-10 2xl:w-[2vw] 2xl:h-[2vw] px-2 pl-2">
                <ShopIcon customSize="w-full h-full" />
              </div>
              <div>
                <h3 className="text-sm 2xl:text-[0.7vw]">Seller Name</h3>
                <p className="font-semibold 2xl:text-[0.8vw]">
                  {data?.orderItems?.length > 0
                    ? data.orderItems[0]?.vendorId?.name
                    : "N/A"}
                </p>
              </div>
            </div>
          </div>
          <p className="text-[1rem] 2xl:text-[1.2vw]">
            Payment Status :{" "}
            <span
              className={`font-semibold ${
                data?.paymentStatus === "PAID"
                  ? "text-limeGreen"
                  : "text-red-500"
              }`}
            >
              {data?.paymentStatus}
            </span>
          </p>

          <p className="text-[1rem] 2xl:text-[1.2vw]">
            Transaction ID :{" "}
            <span className="text-black font-bold">{data.transactionId}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
