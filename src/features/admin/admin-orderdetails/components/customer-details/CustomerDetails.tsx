"use client";

import { useState } from "react";
import { IconRegistry } from "@/constants";
import { TVendorgetOrderHistroyDetailResponseData } from "@/services";
import { formatDateTime } from "@/utils";
import { HiOutlineUserAdd } from "react-icons/hi";
import { ModalCard } from "@/components";
import { DropdownModalContent } from "../dropdown-Modal-Content";

// Props type for CustomerDetails
interface CustomerDetailsProps {
  customerdata: TVendorgetOrderHistroyDetailResponseData;
}

export const CustomerDetails = ({ customerdata }: CustomerDetailsProps) => {
  // Modal open/close state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Local state to hold selected vendor from dropdown
  const [selectedVendor, setSelectedVendor] = useState<string>("");
  const [orderId, setOrderID] = useState("");

  // Open modal
  const handleAssignClick = (id: string) => {
    setIsModalOpen(true);
    setOrderID(id);
  };

  // Close modal + reset selected vendor
  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedVendor("");
  };

  //  Confirm assignment
  const handleAssign = () => {
    if (!selectedVendor) {
      alert("Please select a vendor before assigning.");
      return;
    }
    setIsModalOpen(false);
  };

  //  Fallback if no data is provided
  if (!customerdata) return <div>No customer details available</div>;

  return (
    <section>
      {/*  Main Customer Card */}
      <div className="bg-white rounded-lg shadow-md p-5 2xl:p-[1.25vw] flex md:flex-row flex-col gap-[2rem] xl:gap-[10rem] 2xl:gap-[10vw] items-baseline">
        {/* Left: Customer Info */}
        <div className="flex flex-col gap-[1rem] 2xl:gap-[1vw] pt-[1rem] 2xl:pt-[1vw]">
          <h2 className="font-light text-[1.1rem] 2xl:text-[1.3vw]">
            Customer Name:{" "}
            <span className="font-semibold">
              {customerdata?.orderItems[0].vendorId.name || "N/A"}
            </span>
          </h2>

          {/*  Email */}
          <p className="flex gap-2 text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.GmailIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" />
            {customerdata?.orderItems[0].vendorId.email || "N/A"}
          </p>

          {/*  Phone */}
          <p className="flex gap-2 text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.DashboardCallIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" />
            {customerdata?.orderItems[0].vendorId.phoneNumber || "N/A"}
          </p>

          {/*  Address */}
          <p className="flex gap-2 text-[1rem] 2xl:text-[1.2vw] w-full md:w-[80%]">
            <IconRegistry.DashboardLocationIcon customSize="w-[1.8rem] 2xl:w-[2.1vw]" />
            {customerdata?.orderItems[0].vendorId.address || "N/A"}
          </p>
        </div>

        {/*  Right: Order Info + Assign Button */}
        <div className="flex flex-col gap-[0.5rem] items-center md:items-start">
          {/*  Order Date */}
          <h2 className="text-center font-light text-[1rem] 2xl:text-[1.1vw]">
            Order Date:{" "}
            <span className="font-semibold">
              Placed on:{" "}
              {formatDateTime(
                customerdata?.orderItems[0].vendorId.created_at,
                "date"
              ) || "N/A"}
            </span>
          </h2>

          {/*  Price */}
          <p className="text-[1.1rem] 2xl:text-[1.3vw] text-purple-600 font-semibold">
            AED {customerdata?.orderItems[0].price || "N/A"}
          </p>
          <p className="font-light text-[1rem] 2xl:text-[1.1vw]">
            Total Amount
          </p>

          {/*  Assign Order Button */}
          <div>
            <button
              onClick={() => handleAssignClick(customerdata?.id)}
              className="backdrop-blur-sm bg-lightRed/20 text-white py-2 px-4 2xl:py-[0.5vw] 2xl:px-[1vw] rounded flex justify-center items-center gap-2"
            >
              <span className="p-[0.3rem] rounded-md">
                <HiOutlineUserAdd className="text-lightRed font-bold text-[1.3rem] 2xl:text-[1.5vw]" />
              </span>
              <span className="text-lightRed font-semibold text-[1rem] 2xl:text-[1.2vw]">
                Assign Order
              </span>
            </button>
          </div>
        </div>
      </div>

      {/*  Modal for Assigning Vendor */}
      <ModalCard
        isOpen={isModalOpen}
        onClose={handleCancel}
        title="Assign Order"
        height="h-[20rem]"
      >
        <DropdownModalContent
          orderId={orderId}
          selected={selectedVendor}
          onChange={setSelectedVendor}
          onCancel={handleCancel}
          onConfirm={handleAssign}
        />
      </ModalCard>
    </section>
  );
};
