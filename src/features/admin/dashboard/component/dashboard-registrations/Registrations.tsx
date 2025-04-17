"use client";

import { FaCheckSquare } from "react-icons/fa";
import { FaSquareXmark } from "react-icons/fa6";
import { Table } from "@/components";
import { useAdminNewRegistrationsQuery } from "@/services";

// DashboardCount component: Displays a table of recent vendor orders
export function Registrations() {
  // Fetching recent orders using a custom hook (RTK Query most likely)
  const {
    isError,
    isLoading,
    data: orderData,
  } = useAdminNewRegistrationsQuery();

  // Fallback to an empty array if no data is available
  const productData = orderData ?? [];

  // Check if data is missing, still loading, or failed to fetch
  const hasNoData = !productData.length;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // Show a fallback loading or error message
  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-5 w-full h-[25rem] 2xl:h-[19vw] overflow-hidden xl:w-[42.2rem] 2xl:w-[60.2vw]">
      {/* Header section */}
      <div className="flex md:flex-row flex-col justify-between md:items-center">
        <h2 className="text-[1.2rem] 2xl:text-[1.2vw] font-semibold mb-4">
          New Registrations
        </h2>
      </div>

      {/* Scrollable Table */}
      <div className="h-[20rem] overflow-y-auto pr-2 scroll-smooth">
        <Table
          headerStyles={{
            "Id": "min-w-[8rem] 2xl:min-w-[8vw]",
            "Seller Name": "min-w-[10rem] 2xl:min-w-[15vw]",
            "Store Name": "min-w-[10rem] 2xl:min-w-[15vw]",
            "Email": "min-w-[10rem] 2xl:min-w-[10vw]",
            "Action": "min-w-[8rem] 2xl:min-w-[8vw]",
          }}
          headers={["Id", "Seller Name", "Store Name", "Email", "Action"]}
          data={productData}
          renderCell={(item, header) => {
            switch (header) {
              case "Id":
                return item.id;
              case "Seller Name":
                return item?.name;
              case "Store Name":
                return item.storeName;
              case "Email":
                return item.email;
              case "Action":
                return (
                  <div className="flex justify-around items-center">
                    <FaSquareXmark  className="cursor-pointer  text-red-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    <FaCheckSquare  className="cursor-pointer text-green-600 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </div>
                );
              default:
                return null;
            }
          }}
        />
      </div>
    </div>
  );
}
