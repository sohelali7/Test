"use client";

import { Dropdown, Table, VendorHeadingTitle } from "@/components";
import { IconRegistry } from "@/constants";
import {
  CallingIcon,
  CardIcon,
  LocationIcon,
  MessageIcon,
  ShopIcon,
} from "@/features";
import {
  IInvoice,
  TCustomerGetRefundDetailsResponseData,
  useDownloadInvoiceMutation,
  useUpdateRefundStatusMutation,
} from "@/services";
import { IApiError } from "@/utils";

import Image from "next/image";
import { useState } from "react";
// import Image from "next/image";
// import { BiChevronDown } from "react-icons/bi";

interface CustomerDetailsProps {
  data: TCustomerGetRefundDetailsResponseData;
}

export function AdminRefundDetails({ data }: CustomerDetailsProps) {
  // const orderNumber = "ORD123456";
  // const status = "Pending";
    const statusOptions = ["Pending", "Approved", "Rejected"] as const;
    type StatusType = (typeof statusOptions)[number];
  
    
    const [status, setStatus] = useState<StatusType>(data.status as StatusType);

  const handleDownloadSuccessCallback = (data: IInvoice) => {
    if (data?.pdfPath) {
      window.open(data.pdfPath, "_blank");
    } else {
      alert("Download link is not available.");
    }
  };

  const handleDownloadErrorCallback = (error: IApiError) => {
    console.log(error);
    if (
      error?.message === "Invoice can only be generated for completed orders"
    ) {
      alert("Invoice can only be generated for completed orders.");
    } else {
      alert("An error occurred while downloading the invoice.");
    }
  };

  const handleDownloadInvoice = () => {
    onDownloadInvoice(data?.id as string);
  };

  const { onDownloadInvoice } = useDownloadInvoiceMutation({
    onSuccessCallback: handleDownloadSuccessCallback,
    onErrorCallback: handleDownloadErrorCallback,
  });

   const { onUpdateRefundStatus } = useUpdateRefundStatusMutation({
     onSuccessCallback: (res) => {
       console.log("Status updated successfully", res);
     },
     onErrorCallback: (err) => {
       console.error("Failed to update status", err.message);
     },
   });
  return (
    <div className="p-8 bg-cardGray rounded-xl m-2 space-y-8">
      {/* Header */}
      <div className="flex justify-between">
        <VendorHeadingTitle
          title={`Request ID : - #${data?.order?.orderNumber ?? "N/A"}`}
          breadcrumbs={[
            { label: "Dashboard", href: "#" },
            { label: `Request ID : - #${data?.order?.orderNumber ?? "N/A"}` },
          ]}
        />

        <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center">
          <div className="w-[200px]">
            <Dropdown
              options={statusOptions as unknown as string[]}
              selected={status}
              placeholder="Select status"
              onSelect={(newStatus) => {
                const updatedStatus = newStatus as StatusType;
                setStatus(updatedStatus);
                onUpdateRefundStatus({
                  id: data.id,
                  payload: { status: updatedStatus },
                });
              }}
            />
          </div>
          <button
            className="flex items-center bg-white shadow-sm px-4 py-2 rounded-lg gap-2"
            onClick={handleDownloadInvoice}
          >
            <IconRegistry.InvoiceIcon customSize="w-4 h-4 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
            <span className="text-[1rem] 2xl:text-[1vw] font-medium">
              Download Invoice
            </span>
          </button>
        </div>
      </div>

      {/* Customer Info */}
      <div className="bg-white p-5 rounded-xl space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm 2xl:text-[0.8vw]">
              Request Date:
              <span className="font-semibold ml-1 2xl:text-[0.8vw]">
                {new Date(data.requestDate).toLocaleDateString()}
              </span>
            </p>
            <p className="text-sm 2xl:text-[0.7vw]">
              Customer Name:
              <span className="font-semibold ml-1 2xl:text-[0.7vw]">
                {data.customer.name}
              </span>
            </p>
          </div>
          <div className="sm:mr-60">
            <h2 className="text-lg 2xl:text-[1.4vw] font-semibold text-customLightPurple">
              AED {data.totalRefundAmount.toFixed(2)}
            </h2>
            <p className="flex justify-start items-start 2xl:text-[1vw] ">
              Refund Amount
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <MessageIcon customSize="h-full w-full" />
            </div>
            <span className="2xl:text-[0.8vw]">{data.customerEmail}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <CallingIcon />
            </div>
            <span className="2xl:text-[0.8vw]">{data.customerPhoneNumber}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <LocationIcon customSize="h-full w-full" />
            </div>
            <span className="2xl:text-[0.8vw]">{data.billingAddress}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div>
        <h2 className="font-semibold text-2xl mb-2 2xl:text-[1.5vw]">
          Product Details
        </h2>
        <div className="bg-white p-5 rounded-t-xl">
          <Table
            headerStyles={{
              "Product Name": "min-w-[14rem] 2xl:min-w-[14vw]",
              SKU: "min-w-[10rem] 2xl:min-w-[10vw]",
              Quantity: "min-w-[10rem] 2xl:min-w-[10vw]",
              Subtotal: "min-w-[10rem] 2xl:min-w-[10vw] text-right",
            }}
            headers={["Product Name", "SKU", "Quantity", "Subtotal"]}
            data={[data]}
            renderCell={(item, header) => {
              switch (header) {
                case "Product Name":
                  return data.productName;
                case "SKU":
                  return data.product.sku;
                case "Quantity":
                  return data.quantity;
                case "Subtotal":
                  return (
                    <div className="text-right font-semibold text-gray-800">
                      AED {data.subtotal.toFixed(2)}
                    </div>
                  );
                default:
                  return null;
              }
            }}
          />
          <div className="text-right font-semibold text-gray-800 py-3 2xl:py-3">
            Total: AED {data.subtotal.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Return Reason */}
      <div className="space-y-2">
        <p>
          <strong className="2xl:text-[0.8vw]">Return Reason:</strong>
          <span className="ml-1 2xl:text-[0.8vw]">{data.reason}</span>
        </p>
        <p>
          <strong className="2xl:text-[0.8vw]">Customer Notes:</strong>
          <span className="ml-1 2xl:text-[0.8vw]">
            {data.additionalComments}
          </span>
        </p>
      </div>

      {/* Uploaded Images */}
      <div>
        <h2 className="font-semibold text-2xl 2xl:text-[1.5vw] mb-2">
          Uploaded Images
        </h2>
        <div className="flex gap-3 flex-wrap">
          {data.imageUrls.map((url, index) => (
            <Image
              key={index}
              src={url}
              alt={`Refund Image ${index + 1}`}
              className="rounded-2xl"
              width={128}
              height={128}
            />
          ))}
        </div>
      </div>

      {/* Refund & Return Details */}
      <div>
        <h2 className="font-semibold text-2xl mb-2 2xl:text-[1.5vw]">
          Refund & Return Details
        </h2>
        <div className="bg-white rounded-lg p-5 space-y-4">
          <div className="flex justify-between">
            <div className="flex items-center gap-2">
              <div className="w-14 h-14">
                <CardIcon customSize="w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium whitespace-nowrap 2xl:text-[0.8vw]">
                  Payment Method
                </span>
                <span className="font-semibold 2xl:text-[0.8vw]">
                  {data.paymentMethod}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-10 h-10">
                <ShopIcon customSize="w-full h-full" />
              </div>
              <div>
                <h3 className="font-semibold 2xl:text-[0.8vw]">UrbanNest</h3>
                <p className="text-sm 2xl:text-[0.7vw]">Seller Name</p>
              </div>
            </div>
          </div>
          <div>
            <span className="font-medium 2xl:text-[0.8vw]">
              Return Tracking Number:
            </span>
            <span className="font-semibold ml-1 2xl:text-[0.8vw]">
              {data?.order?.orderNumber ?? "N/A"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
