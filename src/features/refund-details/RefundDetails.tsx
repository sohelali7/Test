"use client";

import { Table, VendorHeadingTitle } from "@/components";
import { IconRegistry, ImageRegistry } from "@/constants";
import {
  CallingIcon,
  CardIcon,
  LocationIcon,
  MessageIcon,
  ShopIcon,
} from "@/features";
import Image from "next/image";
import { BiChevronDown } from "react-icons/bi";

const vendorServiceData = [
  {
    product_name: "Wireless Earbuds",
    SKU: "SKU-12345",
    Quanti: "2",
    subtotal: 18.0,
  },
];

export function RefundDetails() {
  return (
    <div className="p-8 bg-cardGray rounded-xl m-2 space-y-8">
      {/* Header */}
      <div className="flex justify-between">
        <VendorHeadingTitle
          title={`Request ID  :  - #R12345`}
          breadcrumbs={[
            { label: "Dashboard", href: "#" },
            { label: "Request ID  : #R12345" },
          ]}
        />

        <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center">
          <div className="flex items-center bg-white px-4 py-2 rounded-lg shadow-sm">
            <span className="text-sm font-medium ">Status:</span>
            <span className="text-lightOrange font-medium mx-2">Pending</span>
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
              <span className="font-semibold 2xl:text-[0.8vw]">
                March 10, 2025
              </span>
            </p>
            <p className="text-sm 2xl:text-[0.7vw]">
              Customer Name:{" "}
              <span className="font-semibold 2xl:text-[0.7vw]">John Doe</span>
            </p>
          </div>
          <div className=" sm:mr-60">
            <h2 className="text-lg 2xl:text-[1.4vw] font-semibold text-customLightPurple">
              $150.00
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
            <span className="2xl:text-[0.8vw]">johndoe@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <CallingIcon />
            </div>
            <span className="2xl:text-[0.8vw]">+61 2020 30300</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <LocationIcon customSize="h-full w-full" />
            </div>
            <span className="2xl:text-[0.8vw]">
              Flat No. 12B, Sunshine Apartments, 123 Maple Street, Near City
              Park, Springfield, IL, 62704, United States
            </span>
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
            headers={["Product Name", "SKU", "Quantity", "Subtotal"]}
            data={vendorServiceData}
            renderCell={(item, header) => {
              switch (header) {
                case "Product Name":
                  return item.product_name;
                case "SKU":
                  return item.SKU;
                case "Quantity":
                  return item.Quanti;
                case "Subtotal":
                  return (
                    <div className="text-right font-semibold text-gray-800  ">
                      ${item.subtotal.toFixed(2)}
                    </div>
                  );
                default:
                  return null;
              }
            }}
          />
        </div>
      </div>

      {/* Return Reason */}
      <div className="space-y-2">
        <p>
          <strong className="2xl:text-[0.8vw]">Return Reason:</strong>{" "}
          <span className="2xl:text-[0.8vw]">Defective Item</span>
        </p>
        <p>
          <strong className="2xl:text-[0.8vw]">Customer Notes:</strong>{" "}
          <span className="2xl:text-[0.8vw]">
            The left earbud is not working. I want a replacement or refund.
          </span>
        </p>
      </div>

      {/* Uploaded Images */}
      <div>
        <h2 className="font-semibold text-2xl 2xl:text-[1.5vw] mb-2">
          Uploaded Images
        </h2>
        <div className="flex gap-3 flex-wrap">
          <Image
            src={ImageRegistry.RefundDetailsimage1}
            alt="Refund Image 1"
            className="rounded-2xl"
            width={128}
            height={128}
          />
          <Image
            src={ImageRegistry.RefundDetailsimage2}
            alt="Refund Image 2"
            className="rounded-2xl"
            width={128}
            height={128}
          />
          <Image
            src={ImageRegistry.RefundDetailsimage3}
            alt="Refund Image 3"
            className="rounded-2xl"
            width={128}
            height={128}
          />
        </div>
      </div>

      {/* Refund & Return Details */}
      <div>
        <h2 className="font-semibold text-2xl mb-2 2xl:text-[1.5vw]">
          Refund & Return Details
        </h2>
        <div className="bg-white rounded-lg p-5 space-y-4">
          <div className="flex justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-14 h-14">
                  <CardIcon customSize="w-full h-full" />
                </div>
                <div className="flex flex-col ">
                  <span className="text-sm font-medium whitespace-nowrap 2xl:text-[0.8vw]">
                    Payment Method
                  </span>

                  <span className="font-semibold 2xl:text-[0.8vw]">
                    Credit Card
                  </span>
                </div>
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
              Return Tracking Number:{" "}
            </span>
            <span className="font-semibold 2xl:text-[0.8vw]">#TS45203156</span>
          </div>
        </div>
      </div>
    </div>
  );
}
