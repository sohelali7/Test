"use client";

import { useState } from "react";
import { CustomerDetails, PaymentDetails, ProductDetails } from "./components";
import { ModalCard, VendorHeadingTitle } from "@/components";
import { IconRegistry } from "@/constants";
import {
  IInvoice,
  TVendorgetOrderHistroyDetailResponseData,
  useCreateDownloadInvoiceMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { DropdownModalContent } from "./dropdown-Modal-Content";
// make sure it's correctly imported

/**
 * Props type definition for OrderDetails component.
 */
interface OrderDetailsProps {
  data: TVendorgetOrderHistroyDetailResponseData;
  RefetchOrderDetails: () => void;
}

export function AdminOrderDetails({ data }: OrderDetailsProps) {
  const currentStatus = data?.orderStatus;

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [nextStatus, setNextStatus] = useState<string | null>(null);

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

  const RefetchOrderDetails = () => {
    // You can trigger a refetch here if needed
    setIsModalOpen(false);
  };

  // Invoice Download
  const handleDownloadSuccessCallback = (invoiceData: IInvoice) => {
    if (invoiceData?.pdfPath) {
      window.open(invoiceData.pdfPath, "_blank");
    } else {
      alert("Download link is not available.");
    }
  };

  const handleDownloadErrorCallback = (error: IApiError) => {
    console.error(error);
    if (
      error?.message === "Invoice can only be generated for completed orders"
    ) {
      alert("Invoice can only be generated for completed orders.");
    } else {
      alert("An error occurred while downloading the invoice.");
    }
  };

  const { onDownloadInvoice } = useCreateDownloadInvoiceMutation({
    onSuccessCallback: handleDownloadSuccessCallback,
    onErrorCallback: handleDownloadErrorCallback,
  });

  const handleDownloadInvoice = () => {
    if (data?.id) {
      onDownloadInvoice(data.id);
    } else {
      alert("Invalid order ID.");
    }
  };

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      <div className="flex flex-col xl:flex-row justify-between mb-[0.6rem]">
        <div>
          <VendorHeadingTitle
            title={`Order Id - ${data?.orderNumber ?? "N/A"}`}
            breadcrumbs={[
              { label: "Dashboard", href: "#" },
              { label: "Order Management", href: "#" },
              { label: "Order Details" },
            ]}
          />
        </div>

        {/* Header buttons and heading title */}
        <div className="flex flex-col sm:flex-row justify-end sm:items-center items-end gap-[1rem] sm:gap-[1rem] 2xl:gap-[1vw]">
          {/* Status Dropdown */}
          <div
            className="flex items-center bg-white px-4 py-2 rounded-lg shadow-sm cursor-pointer"
            onClick={() => {
              if (
                currentStatus === "PENDING" ||
                currentStatus === "PROCESSING" ||
                currentStatus === "ON_THE_WAY"
              ) {
                handleOpenModal(data?.id);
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
                  ? "text-blue-500"
                  : currentStatus === "COMPLETED"
                  ? "text-green-500"
                  : "text-gray-500"
              }`}
            >
              {currentStatus}
            </span>
          </div>

          {/* Download Invoice Button */}
          <button
            className="flex items-center justify-center bg-white shadow-sm px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw] rounded-lg"
            onClick={handleDownloadInvoice}
          >
            <IconRegistry.InvoiceIcon customSize="xl:w-[1.3rem] xl:h-[1.3rem] w-[1rem] h-[1rem] 2xl:w-[1vw] 2xl:h-[1vw]" />
            <span className="xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] font-medium">
              Download Invoice
            </span>
          </button>
        </div>
      </div>

      {/*  Order Details Sections */}
      <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
        <CustomerDetails customerdata={data} />
        <ProductDetails customerdata={data} />
        <PaymentDetails customerdata={data} />
      </div>

      {/*  Status Change Modal */}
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
              (nextStatus?.toUpperCase() || currentStatus?.toUpperCase()) as
                | "PENDING"
                | "PROCESSING"
                | "ON_THE_WAY"
                | "COMPLETED"
            }
            onCancel={handleCancel}
            onSuccess={RefetchOrderDetails}
          />
        )}
      </ModalCard>
    </div>
  );
}
