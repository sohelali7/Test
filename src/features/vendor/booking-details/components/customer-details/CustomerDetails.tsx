"use client";
import { ModalCard, VendorHeadingTitle } from "@/components";
import { IconRegistry } from "@/constants";
import { WhiteCrossIcon, WhiteSuccessIcon } from "@/features/icons";
import {
  TAdminGetBookingDetailsResponseData,
  useUpdateBookingDeliveryStatusMutation,
} from "@/services";
import { toast } from "react-toastify";
import { DropdownModalContent } from "../dropdown-Modal-Content";
import { useState } from "react";

interface IBookingDetailsProps {
  data: TAdminGetBookingDetailsResponseData;
  VendorMyBookingByIdRefetch: () => void;
}

export const CustomerDetails = ({
  data,
  VendorMyBookingByIdRefetch,
}: IBookingDetailsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const currentStatus = data?.orderBookStatus;

  const { onUpdateBookingDeliveryStatus, isPending } =
    useUpdateBookingDeliveryStatusMutation({
      onSuccessCallback: (response) => {
        toast.success(response.message);
        VendorMyBookingByIdRefetch();
        setIsModalOpen(false);
      },
      onErrorCallback: (err) => toast.error(err?.message),
    });

  const handleOpenModal = (id: string) => {
    setOrderId(id);
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setOrderId(null);
  };

  // const handleConfirm = () => {
  //   if (!orderId) return;

  //   let nextStatus: "PROCESSING" | "ON_THE_WAY" | "COMPLETED" | null = null;

  //   if (currentStatus === "Pending") {
  //     nextStatus = "PROCESSING";
  //   } else if (currentStatus === "PROCESSING") {
  //     nextStatus = "ON_THE_WAY";
  //   } else if (currentStatus === "COMPLETED") {
  //     nextStatus = "COMPLETED";
  //   }

  //   if (!nextStatus) return;

  //   onUpdateBookingDeliveryStatus({
  //     id: orderId,
  //     payload: { status: nextStatus },
  //   });
  // };

  return (
    <section>
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between mb-[0.6rem]">
        <VendorHeadingTitle
          title={`Booking Id ${data?.orderId}`}
          breadcrumbs={[
            { label: "Dashboard", href: "#" },
            { label: "Booking", href: "#" },
            { label: "Booking Details" },
          ]}
        />
        <div className="flex flex-col sm:flex-row sm:items-center items-end gap-[1rem] sm:gap-[1rem] 2xl:gap-[1vw]">
          <div
            className="flex items-center bg-white px-4 py-2 rounded-lg shadow-sm cursor-pointer"
            onClick={() => {
              if (
                currentStatus === "PROCESSING" ||
                currentStatus === "ON_THE_WAY"
              ) {
                handleOpenModal(data?.id);
              }
            }}
          >
            <span className="text-[1rem] 2xl:text-[1vw] font-medium">
              Change Status :
            </span>
            <span
              className={`font-medium mx-2 text-[1rem] 2xl:text-[1vw] ${
                currentStatus === "PENDING"
                  ? "text-lightOrange"
                  : currentStatus === "PROCESSING"
                  ? "text-blue-700"
                  : currentStatus === "ON_THE_WAY"
                  ? "text-[#9E59C9]"
                  : currentStatus === "COMPLETED"
                  ? "text-[#0ED138]"
                  : "text-gray-500"
              }`}
            >
              {currentStatus}
            </span>
          </div>

          <button className="flex items-center bg-white shadow-sm px-4 py-2 rounded-lg">
            <IconRegistry.InvoiceIcon customSize="w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
            <span className="text-[1rem] 2xl:text-[1vw] font-medium ml-2">
              Download Invoice
            </span>
          </button>
        </div>
      </div>

      {/* Customer Info + Actions */}
      <div className="bg-white rounded-lg shadow-md p-5 flex md:flex-row flex-col gap-10 items-baseline">
        <div className="flex flex-col gap-4">
          <h2 className="font-light text-[1rem] 2xl:text-[1vw]">
            Customer Name:{" "}
            <span className="font-semibold text-[1rem] 2xl:text-[1vw]">
              {data?.customerName}
            </span>
          </h2>
          <p className="flex gap-2 text-[1rem] 2xl:text-[1vw]">
            <IconRegistry.GmailIcon customSize="w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />{" "}
            {data?.customerEmail}
          </p>
          <p className="flex gap-2 text-[1rem] 2xl:text-[1vw]">
            <IconRegistry.DashboardCallIcon customSize="w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />{" "}
            {data?.customerPhone}
          </p>
          <p className="flex gap-2 text-[1rem] 2xl:text-[1vw]">
            <IconRegistry.DashboardLocationIcon customSize="w-5 h-5 2xl:w-[1.6vw] 2xl:h-[1.6vw]" />{" "}
            {data?.customerAddress}
          </p>
        </div>

        <div className="flex flex-col gap-3 items-start">
          <h2 className="font-light text-[1rem] 2xl:text-[1vw]">
            Booking Date:{" "}
            <span className="font-semibold text-[1rem] 2xl:text-[1vw]">
              {data?.orderDate} | {data?.arrivalTime}
            </span>
          </h2>
          <p className="text-purple-600 font-semibold text-[1rem] 2xl:text-[1vw]">
            {data?.totalAmount}
          </p>
          <p className="font-light text-[1rem] 2xl:text-[1vw]">Total Amount</p>

          {/* Show only when status is Pending */}
          {currentStatus === "PENDING" && (
            <div className="flex gap-2 mt-2">
              <button
                disabled={isPending}
                onClick={() =>
                  onUpdateBookingDeliveryStatus({
                    id: data?.id,
                    payload: { status: "PENDING" },
                  })
                }
                className="bg-lightRed text-white py-2 pl-[0.5rem] pr-[2rem] rounded-lg flex items-center gap-2"
              >
                <span className="bg-red-500 p-[0.3rem] rounded-md">
                  <WhiteCrossIcon customSize="w-[0.8rem] 2xl:w-[0.8vw]" />
                </span>
                <span className="text-[0.9rem] 2xl:text-[0.9vw]">Reject</span>
              </button>
              <button
                disabled={isPending}
                onClick={() => handleOpenModal(data?.id)}
                className="bg-limeGreen text-white py-2 pl-[0.5rem] pr-[2rem] rounded-lg flex items-center gap-2"
              >
                <span className="bg-green-700 p-[0.3rem] rounded-md">
                  <WhiteSuccessIcon customSize="w-[0.8rem] 2xl:w-[0.8vw]" />
                </span>
                <span className="text-[0.9rem] 2xl:text-[0.9vw]">Accept</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Assign/Status Update */}
      <ModalCard
        isOpen={isModalOpen}
        onClose={handleCancel}
        title=""
        height="h-[25rem] md:h-[23rem] 2xl:h-[20vw]"
        width="w-[28rem] 2xl:w-[30vw]"
      >
        {orderId && (
          <DropdownModalContent
            orderId={orderId}
            status={
              currentStatus?.toUpperCase() as
                | "PENDING"
                | "PROCESSING"
                | "ON_THE_WAY"
                | "COMPLETED"
            }
            onCancel={handleCancel}
            onSuccess={VendorMyBookingByIdRefetch}
          />
        )}
      </ModalCard>
    </section>
  );
};
