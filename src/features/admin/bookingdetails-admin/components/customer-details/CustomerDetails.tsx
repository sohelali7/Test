"use client";

import { useState } from "react";
import { IconRegistry } from "@/constants";
import { formatDateTime } from "@/utils";
import { HiOutlineUserAdd } from "react-icons/hi";
import { ModalCard } from "@/components";
import { DropdownModalContent } from "../dropdown-Modal-Content";
import { TAdminGetBookingDetailsResponseData } from "@/services";

interface CustomerDetailsProps {
  data: TAdminGetBookingDetailsResponseData;
}

export const CustomerDetails = ({ data }: CustomerDetailsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [bookingId, setBookingID] = useState("");

  const handleAssignClick = (id: string) => {
    setIsModalOpen(true);
    setBookingID(id);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedStaff("");
  };

  const handleAssign = () => {
    setIsModalOpen(false);
  };

  if (!data) return <div>No customer details available</div>;

  const orderItem = data;
  const vendor = orderItem;

  return (
    <section>
      <div className="bg-white rounded-lg shadow-md p-5 2xl:p-[1.25vw] flex md:flex-row flex-col gap-[2rem] xl:gap-[10rem] 2xl:gap-[10vw] items-baseline">
        {/* Left: Customer Info */}
        <div className="flex flex-col gap-[1rem] 2xl:gap-[1vw] pt-[1rem] 2xl:pt-[1vw]">
          <h2 className="font-light text-[1.1rem] 2xl:text-[1.3vw]">
            Customer Name:{" "}
            <span className="font-semibold">
              {vendor?.customerName || "N/A"}
            </span>
          </h2>

          {/* Email */}
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.GmailIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" />
            {vendor?.customerEmail || "N/A"}
          </p>

          {/* Phone */}
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.DashboardCallIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" />
            {vendor?.customerPhone || "N/A"}
          </p>

          {/* Address */}
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw] w-full md:w-[80%]">
            <IconRegistry.DashboardLocationIcon customSize="w-[1.8rem] 2xl:w-[2.1vw]" />
            {vendor?.customerAddress || "N/A"}
          </p>
        </div>

        {/* Right: Order Info & Assign Button */}
        <div className="flex flex-col gap-[0.5rem] 2xl:gap-[0.5vw] items-center md:items-start">
          {/* Order Date */}
          <h2 className="text-center font-light text-[1rem] 2xl:text-[1.1vw]">
            Order Date:{" "}
            <span className="font-semibold">
              Placed on: {formatDateTime(vendor?.created_at, "date") || "N/A"}
            </span>
          </h2>

          {/* Price */}
          <p className="text-[1.1rem] 2xl:text-[1.3vw] text-purple-600 font-semibold">
            AED {vendor?.totalAmount || "N/A"}
          </p>
          <p className="font-light text-[1rem] 2xl:text-[1.1vw]">
            Total Amount
          </p>

          {/* Assign Order Button */}
          <div>
            <button
              onClick={() => handleAssignClick(vendor?.id)}
              className="backdrop-blur-sm bg-lightRed/20 text-white py-2 px-4 2xl:py-[0.5vw] 2xl:px-[1vw] rounded flex justify-center items-center gap-2"
            >
              <span className="p-[0.3rem] 2xl:p-[0.3vw] rounded-md">
                <HiOutlineUserAdd className="text-lightRed font-bold text-[1.3rem] 2xl:text-[1.5vw]" />
              </span>
              <span className="text-lightRed font-semibold text-[1rem] 2xl:text-[1.2vw]">
                Assign Order
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal Component */}
      <ModalCard
        isOpen={isModalOpen}
        onClose={handleCancel}
        title="Assign Order"
      >
        <DropdownModalContent
          bookingId={bookingId}
          selected={selectedStaff}
          onChange={setSelectedStaff}
          onCancel={handleCancel}
          onConfirm={handleAssign}
        />
      </ModalCard>
    </section>
  );
};
