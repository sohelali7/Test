import { IconRegistry } from "@/constants";
import { WhiteSuccessIcon } from "@/features/icons";
// import { HiOutlineUserAdd } from "react-icons/hi";
// import { RxCross2 } from "react-icons/rx";

export const CustomerDetails = () => {
  return (
    <section>
      {/* Order details */}
      <div className="bg-white rounded-lg shadow-md p-5 2xl:p-[1.25vw] flex md:flex-row flex-col gap-[2rem] xl:gap-[10rem] 2xl:gap-[10vw] items-baseline">
        {/* Customer info */}
        <div className="flex flex-col gap-[1rem] 2xl:gap-[1vw] pt-[1rem] 2xl:pt-[1vw]">
          <h2 className="font-light text-[1.1rem] 2xl:text-[1.3vw]">
            Customer Name:{" "}
            <span className="font-semibold">John Doe</span>
          </h2>
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.GmailIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" />
            john.doe@example.com
          </p>
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.DashboardCallIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" />
            +971 50 123 4567
          </p>
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw] w-full md:w-[80%]">
            <IconRegistry.DashboardLocationIcon customSize="w-[1.8rem] 2xl:w-[2.1vw]" />
            123 Downtown St, Dubai, UAE
          </p>
        </div>

        {/* Order details */}
        <div className="flex flex-col gap-[0.5rem] 2xl:gap-[0.5vw] items-center md:items-start">
          <h2 className="text-center font-light text-[1rem] 2xl:text-[1.1vw]">
            Order Date:{" "}
            <span className="font-semibold">Placed on: 2025-04-05</span>
          </h2>
          <p className="text-[1.1rem] 2xl:text-[1.3vw] text-purple-600 font-semibold">
            AED 320.00
          </p>
          <p className="font-light text-[1rem] 2xl:text-[1.1vw]">
            Total Amount
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2 mt-2 w-[14rem] 2xl:w-[15vw]">
            <button className="backdrop-blur-sm bg-red-100 text-white py-2 px-4 2xl:py-[0.7vw] 2xl:px-[1vw] rounded flex justify-center items-center gap-2 2xl:gap-[0.5vw]">
              <span className="bg-red-100 p-[0.3rem] 2xl:p-[0.3vw] rounded-md">
                <WhiteSuccessIcon customSize="w-[0.8rem] 2xl:w-[1vw] 2xl:h-[1vw]" />
              </span>
              <span className="text-red-500 font-semibold text-[1rem] 2xl:text-[1.2vw]">
                Assign Order
              </span>
            </button>
            {/* <button className="backdrop-blur-sm bg-lightRed/20 text-white py-2 px-4 2xl:py-[0.5vw] 2xl:px-[1vw] rounded flex justify-center items-center gap-2">
              <span className="p-[0.3rem] 2xl:p-[0.3vw] rounded-md">
                <RxCross2 className="text-lightRed font-bold text-[1.3rem] 2xl:text-[1.5vw]" />
              </span>
              <span className="text-lightRed font-semibold text-[1rem] 2xl:text-[1.2vw]">
                Cancel Order
              </span>
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
};
