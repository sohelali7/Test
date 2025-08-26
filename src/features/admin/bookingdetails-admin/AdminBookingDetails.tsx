"use client";

import { useState } from "react";
import { CustomerDetails, PaymentDetails, ServiceDetails } from "./components";
import { TAdminGetBookingDetailsResponseData } from "@/services";
import { IconRegistry } from "@/constants";
import { VendorHeadingTitle, ModalCard } from "@/components";
import { DropdownModalContent } from "./dropdown-Modal-Content";

interface IBookingDetailsProps {
  data: TAdminGetBookingDetailsResponseData;
  VendorMyBookingByIdRefetch: () => void;
}

export function AdminBookingDetails({
  data,
  VendorMyBookingByIdRefetch,
}: IBookingDetailsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [nextStatus, setNextStatus] = useState<string | null>(null);

  const currentStatus = data?.orderBookStatus || "PENDING";

  const handleOpenModal = (id: string) => {
    setOrderId(id);
    setNextStatus(currentStatus);
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setOrderId(null);
    setNextStatus(null);
  };

  const RefetchBookingDetails = () => {
    VendorMyBookingByIdRefetch?.();
    setIsModalOpen(false);
  };

  const handleDownloadPDF = () => {
    
  }

  if (!data || typeof data !== "object") {
    return <div>No booking data found.</div>;
  }

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      {/* Header section */}
      <div className="flex flex-col xl:flex-row justify-between mb-[0.6rem]">
        <div>
          <VendorHeadingTitle
            title={`Booking Id - ${data?.orderId ?? "N/A"}`}
            breadcrumbs={[
              { label: "Dashboard", href: "#" },
              { label: "Booking", href: "/admin/orders" },
              { label: "Booking Details" },
            ]}
          />
        </div>

        <div className="flex flex-col sm:flex-row justify-end sm:items-center items-end gap-[1rem] sm:gap-[1rem] 2xl:gap-[1vw]">
          {/* Status Clickable Dropdown */}
          <div
            className="flex items-center bg-white px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw] rounded-lg shadow-sm cursor-pointer"
            onClick={() => handleOpenModal(data?.id)}
          >
            <span className="xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] font-medium">
              Status :
            </span>
            <span
              className={`font-medium xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] mx-2 ${
                currentStatus === "PENDING"
                  ? "text-lightOrange"
                  : currentStatus === "PROCESSING"
                  ? "text-purple-600"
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

          {/* Invoice Download */}
          <button onClick={handleDownloadPDF} className="flex items-center justify-center bg-white shadow-sm px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw] rounded-lg">
            <IconRegistry.InvoiceIcon customSize="xl:w-[1.3rem] xl:h-[1.3rem] w-[1rem] h-[1rem] 2xl:w-[1vw] 2xl:h-[1vw]" />
            <span className="xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] font-medium">
              Download Invoice
            </span>
          </button>
        </div>
      </div>

      {/* Details Sections */}
      <CustomerDetails data={data} />
      <ServiceDetails data={[data]} />
      <PaymentDetails data={data} />

      {/* Status Change Modal */}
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
              (nextStatus?.toUpperCase() || currentStatus.toUpperCase()) as
                | "PENDING"
                | "PROCESSING"
                | "ON_THE_WAY"
                | "COMPLETED"
                | "CANCELLED"
            }
            onCancel={handleCancel}
            onSuccess={RefetchBookingDetails}
          />
        )}
      </ModalCard>
    </div>
  );
}
