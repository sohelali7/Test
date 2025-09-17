"use client";
import { IconRegistry } from "@/constants";
import { WhiteSuccessIcon } from "@/features/icons";
import {
  TVendorgetOrderHistroyDetailResponseData,
  useUpdateOrderCancelMutation,
} from "@/services";
import { formatDateTime } from "@/utils";
import { RxCross2 } from "react-icons/rx";
import { ModalCard, VendorHeadingTitle } from "@/components";
import { useState } from "react";
import { DropdownModalContent } from "../dropdown-Modal-Content";
import { toast } from "react-toastify";

interface CustomerDetailsProps {
  customerdata: TVendorgetOrderHistroyDetailResponseData;
  RefetchOrderDetails: () => void;
}

export const CustomerDetails = ({
  customerdata,
  RefetchOrderDetails,
}: CustomerDetailsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [nextStatus, setNextStatus] = useState<string | null>(null);

  const currentStatus = customerdata?.orderStatus;

  const { onCancelOrderByVendor, isPending } = useUpdateOrderCancelMutation({
    onSuccessCallback: (response) => {
      toast.success(response.message);
      RefetchOrderDetails();
      setIsModalOpen(false);
    },
    onErrorCallback: (err) => toast.error(err?.message),
  });

  const handleOpenModal = (id: string) => {
    setOrderId(id);
    setNextStatus(null);
    setIsModalOpen(true);
  };

  const handleMarkAsClick = (id: string) => {
    console.log("handleMarkAsClick", id);

    setOrderId(id);
    handleNext();
    setIsModalOpen(true);
  };

  const handleNext = () => {
    const next = getNextStatus();
    setNextStatus(next);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setOrderId(null);
    setNextStatus(null);
  };

  const getNextStatus = () => {
    if (currentStatus === "PENDING") return "Processing";
    if (currentStatus === "PROCESSING") return "On The Way";
    if (currentStatus === "ON_THE_WAY") return "Completed";
    return "";
  };

  if (!customerdata) return <div>No customer details available</div>;

  return (
    <section>
      <div className="flex flex-col xl:flex-row justify-between mb-[0.6rem]">
        <VendorHeadingTitle
          title={`Order Id - ${customerdata?.orderNumber ?? "N/A"}`}
          breadcrumbs={[
            { label: "Dashboard", href: "#" },
            { label: "Order Management", href: "#" },
            { label: "Order Details" },
          ]}
        />

        <div className="flex flex-col sm:flex-row justify-end sm:items-center items-end gap-[1rem] 2xl:gap-[1vw]">
          <div
            className="flex items-center bg-white px-4 py-2 rounded-lg shadow-sm cursor-pointer"
            onClick={() => {
              if (
                currentStatus === "PENDING" ||
                currentStatus === "PROCESSING" ||
                currentStatus === "ON_THE_WAY"
              ) {
                handleOpenModal(customerdata?.id);
              }
            }}
          >
            <span className="text-[1rem] 2xl:text-[1vw] font-medium">
              Change Status:
            </span>
            <span
              className={`font-medium mx-2 text-[1rem] 2xl:text-[1vw] ${
                currentStatus === "PENDING"
                  ? "text-lightOrange"
                  : currentStatus === "PROCESSING"
                  ? "text-limeGreen"
                  : currentStatus === "ON_THE_WAY"
                  ? "text-darkBlue"
                  : currentStatus === "COMPLETED"
                  ? "text-limeGreen"
                  : "text-gray-500"
              }`}
            >
              {currentStatus}
            </span>
          </div>

          <button className="flex items-center justify-center bg-white shadow-sm px-4 py-2 rounded-lg">
            <IconRegistry.InvoiceIcon customSize="w-[1.2rem] h-[1.2rem] 2xl:w-[1.2vw] 2xl:h-[1.2vw]" />
            <span className="text-[1rem] 2xl:text-[1vw] font-medium ml-2">
              Download Invoice
            </span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-5 flex md:flex-row flex-col gap-10 items-baseline">
        <div className="flex flex-col gap-4">
          <h2 className="font-light 2xl:text-[1.2vw]">
            Customer Name:
            <span className="font-semibold">
              {customerdata?.orderItems[0].vendorId.name || "N/A"}
            </span>
          </h2>
          <p className="flex gap-2 2xl:text-[1.2vw]">
            <IconRegistry.GmailIcon customSize="w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.6vw]" />
            {customerdata?.orderItems[0].vendorId.email || "N/A"}
          </p>
          <p className="flex gap-2 2xl:text-[1.2vw]">
            <IconRegistry.DashboardCallIcon customSize="w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.6vw]" />
            {customerdata?.orderItems[0].vendorId.phoneNumber || "N/A"}
          </p>
          <p className="flex gap-2 2xl:text-[1.2vw] w-full md:w-[80%]">
            <IconRegistry.DashboardLocationIcon customSize="w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.6vw]" />
            {customerdata?.orderItems[0].vendorId.address || "N/A"}
          </p>
        </div>

        <div className="flex flex-col gap-3 items-start">
          <h2 className="font-light 2xl:text-[1.2vw]">
            Order Date:
            <span className="font-semibold">
              Placed on:
              {formatDateTime(customerdata?.created_at, "date") || "N/A"}
            </span>
          </h2>
          <p className="font-light 2xl:text-[1.2vw]">Total Amount</p>

          <p className="text-purple-600 font-semibold 2xl:text-[1.2vw]">
            AED {customerdata?.orderItems[0].price || "N/A"}
          </p>
        </div>

        <div className="flex flex-col gap-2 mt-2 w-[14rem] 2xl:w-[15vw]">
          <button
            className="backdrop-blur-sm bg-limeGreen/20 text-white py-2 px-4 2xl:py-[0.7vw] 2xl:px-[1vw] rounded flex justify-center items-center gap-2 2xl:gap-[0.5vw]"
            onClick={() => handleMarkAsClick(customerdata?.id)}
          >
            <span className="bg-limeGreen p-[0.3rem] 2xl:p-[0.3vw] rounded-md">
              <WhiteSuccessIcon customSize="w-[0.8rem] 2xl:w-[1vw] 2xl:h-[1vw]" />
            </span>
            <span className="text-cardGreen font-semibold text-[1rem] 2xl:text-[1.2vw]">
              Mark as {getNextStatus() || "Processed"}
            </span>
          </button>

          <button
            className="backdrop-blur-sm bg-lightRed/20 text-white py-2 px-4 2xl:py-[0.5vw] 2xl:px-[1vw] rounded flex justify-center items-center gap-2"
            disabled={isPending}
            onClick={() => onCancelOrderByVendor(customerdata?.id)}
          >
            <span className="p-[0.3rem] 2xl:p-[0.3vw] rounded-md">
              <RxCross2 className="text-lightRed font-bold text-[1.3rem] 2xl:text-[1.5vw]" />
            </span>
            <span className="text-lightRed font-semibold text-[1rem] 2xl:text-[1.2vw]">
              Cancel Order
            </span>
          </button>
        </div>
      </div>

      {/* Modal for Status Update */}
      <ModalCard
        isOpen={isModalOpen}
        onClose={handleCancel}
        title=""
        height="h-[30rem] md:h-[23rem] 2xl:h-[20vw]"
        width="w-[28rem]  2xl:w-[30vw]"
      >
        <DropdownModalContent
          orderId={orderId || ""}
          status={
            (nextStatus?.toUpperCase() ||
              currentStatus?.toUpperCase() ||
              "PENDING") as
              | "PENDING"
              | "PROCESSING"
              | "ON_THE_WAY"
              | "COMPLETED"
          }
          onCancel={handleCancel}
          onSuccess={RefetchOrderDetails}
        />
      </ModalCard>
    </section>
  );
};
