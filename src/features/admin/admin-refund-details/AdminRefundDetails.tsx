"use client";

import { Table, VendorHeadingTitle } from "@/components";
import { IconRegistry } from "@/constants";
import {
  CallingIcon,
  CardIcon,
  LocationIcon,
  MessageIcon,
  ShopIcon,
} from "@/features";
// import Image from "next/image";
import { BiChevronDown } from "react-icons/bi";

export function AdminRefundDetails() {
  const orderNumber = "ORD123456";
  const status = "Pending";

  const dummyData = {
    requestDate: "2025-06-25T10:30:00Z",
    customer: { name: "John Doe" },
    customerEmail: "john.doe@example.com",
    customerPhoneNumber: "+971-123456789",
    billingAddress: "123 Downtown Street, Dubai, UAE",
    totalRefundAmount: 150.75,
    productName: "Premium Office Chair",
    product: { sku: "CHAIR123" },
    quantity: 2,
    subtotal: 301.5,
    reason: "Product was defective",
    additionalComments: "Please process refund ASAP",
    imageUrls: [
      "https://via.placeholder.com/128",
      "https://via.placeholder.com/128",
    ],
    paymentMethod: "Credit Card",
    order: { orderNumber: "ORD123456" },
  };

  return (
    <div className="p-8 bg-cardGray rounded-xl m-2 space-y-8">
      {/* Header */}
      <div className="flex justify-between">
        <VendorHeadingTitle
          title={`Request ID  : - #${dummyData.order.orderNumber}`}
          breadcrumbs={[
            { label: "Dashboard", href: "#" },
            { label: `Request ID  : - #${orderNumber}` },
          ]}
        />

        <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center">
          <div className="flex items-center bg-white px-4 py-2 rounded-lg shadow-sm">
            <span className="text-sm font-medium ">Status:</span>
            <span className="text-lightOrange font-medium mx-2">{status}</span>
            <BiChevronDown className="text-gray-400 text-lg" />
          </div>
          <button className="flex items-center bg-white shadow-sm px-4 py-2 rounded-lg gap-2">
            <IconRegistry.InvoiceIcon customSize="w-4 h-4" />
            <span className="text-sm font-medium">Download Invoice</span>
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
                {new Date(dummyData.requestDate).toLocaleDateString()}
              </span>
            </p>
            <p className="text-sm 2xl:text-[0.7vw]">
              Customer Name:
              <span className="font-semibold ml-1 2xl:text-[0.7vw]">
                {dummyData.customer.name}
              </span>
            </p>
          </div>
          <div className="sm:mr-60">
            <h2 className="text-lg 2xl:text-[1.4vw] font-semibold text-customLightPurple">
              AED {dummyData.totalRefundAmount.toFixed(2)}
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
            <span className="2xl:text-[0.8vw]">{dummyData.customerEmail}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <CallingIcon />
            </div>
            <span className="2xl:text-[0.8vw]">
              {dummyData.customerPhoneNumber}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <LocationIcon customSize="h-full w-full" />
            </div>
            <span className="2xl:text-[0.8vw]">{dummyData.billingAddress}</span>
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
            data={[dummyData]}
            renderCell={(item, header) => {
              switch (header) {
                case "Product Name":
                  return dummyData.productName;
                case "SKU":
                  return dummyData.product.sku;
                case "Quantity":
                  return dummyData.quantity;
                case "Subtotal":
                  return (
                    <div className="text-right font-semibold text-gray-800">
                      AED {dummyData.subtotal.toFixed(2)}
                    </div>
                  );
                default:
                  return null;
              }
            }}
          />
          <div className="text-right font-semibold text-gray-800 py-3 2xl:py-3">
            Total: AED {dummyData.subtotal.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Return Reason */}
      <div className="space-y-2">
        <p>
          <strong className="2xl:text-[0.8vw]">Return Reason:</strong>
          <span className="ml-1 2xl:text-[0.8vw]">{dummyData.reason}</span>
        </p>
        <p>
          <strong className="2xl:text-[0.8vw]">Customer Notes:</strong>
          <span className="ml-1 2xl:text-[0.8vw]">
            {dummyData.additionalComments}
          </span>
        </p>
      </div>

      {/* Uploaded Images */}
      <div>
        <h2 className="font-semibold text-2xl 2xl:text-[1.5vw] mb-2">
          Uploaded Images
        </h2>
        {/* <div className="flex gap-3 flex-wrap">
          {dummyData.imageUrls.map((url, index) => (
            <Image
              key={index}
              src={url}
              alt={`Refund Image ${index + 1}`}
              className="rounded-2xl"
              width={128}
              height={128}
            />
          ))}
        </div> */}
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
                  {dummyData.paymentMethod}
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
              {dummyData.order.orderNumber}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
