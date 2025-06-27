"use client";

import { VendorHeadingTitle } from "@/components";

import { CallingIcon, MessageIcon } from "@/features";
// import Image from "next/image";
import { BiChevronDown } from "react-icons/bi";

export function AdminSupportView() {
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
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <MessageIcon customSize="h-[1.5rem] w-[1.5rem] 2xl:h-[1.5vw] 2xl:w-[1.5vw]" />
            </div>
            <span className="2xl:text-[0.8vw]">{dummyData.customerEmail}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-[1.5rem] w-[1.5rem] 2xl:h-[1.5vw] 2xl:w-[1.5vw]">
              <CallingIcon />
            </div>
            <span className="2xl:text-[0.8vw]">
              {dummyData.customerPhoneNumber}
            </span>
          </div>
          <div>
            <h2 className="text-[0.8rem] 2xl:text-[0.8vw]">Subject</h2>
            <p className=" 2xl:text-[0.7vw] font-semibold ">
              Amount debeted but order not placed
            </p>
          </div>
          <div>
            <h2 className="text-[0.8rem] 2xl:text-[0.8vw]">Message</h2>
            <p className=" 2xl:text-[0.7vw] font-semibold ">
              Id est repellat. Aut nemo quasi quibusdam illum deserunt aut
              praesentium
              <br /> id sit. Architecto et eos ex beatae non molestias est hic.
              Similique ullam <br /> voluptas numquam eius omnis magnam
              occaecati.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
