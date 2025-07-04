"use client";

import { VendorHeadingTitle } from "@/components";

import { CallingIcon, MessageIcon } from "@/features";
import { TadminGetSupportDetailsResponseData } from "@/services";
// import Image from "next/image";
import { BiChevronDown } from "react-icons/bi";

interface adminSupportDetailsProps {
  data: TadminGetSupportDetailsResponseData;
}

export function AdminSupportView({ data }: adminSupportDetailsProps) {
  const orderNumber = "ORD123456";

  const dummyData = {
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
            <span className="text-lightOrange font-medium mx-2">
              {data.status}
            </span>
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
                {new Date(data.created_at).toLocaleDateString()}
              </span>
            </p>
            <p className="text-sm 2xl:text-[0.7vw]">
              Customer Name:
              <span className="font-semibold ml-1 2xl:text-[0.7vw]">
                {data.fullName}
              </span>
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6">
              <MessageIcon customSize="h-[1.5rem] w-[1.5rem] 2xl:h-[1.5vw] 2xl:w-[1.5vw]" />
            </div>
            <span className="2xl:text-[0.8vw]">{data.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-[1.5rem] w-[1.5rem] 2xl:h-[1.5vw] 2xl:w-[1.5vw]">
              <CallingIcon />
            </div>
            <span className="2xl:text-[0.8vw]">{data.mobile}</span>
          </div>
          <div>
            <h2 className="text-[0.8rem] 2xl:text-[0.8vw]">Subject</h2>
            <p className=" 2xl:text-[0.7vw] font-semibold ">{data.subject}</p>
          </div>
          <div>
            <h2 className="text-[0.8rem] 2xl:text-[0.8vw]">Message</h2>
            <p className=" 2xl:text-[0.7vw] font-semibold ">{data.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
