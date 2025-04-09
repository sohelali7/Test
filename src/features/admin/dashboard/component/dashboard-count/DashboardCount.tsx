"use client";

import { Table } from "@/components";
import { FiEdit } from "react-icons/fi";
import { IoEyeOutline } from "react-icons/io5";
import { useVendorGetRecentOrderQuery } from "@/services";
import { formatDateTime } from "@/utils";

// DashboardCount component: Displays a table of recent vendor orders
export function DashboardCount() {
  // Fetching recent orders using a custom hook (RTK Query most likely)
  const {
    isError,
    isLoading,
    data: orderData,
  } = useVendorGetRecentOrderQuery();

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
            "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
            Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
            "Product(S)": "min-w-[15rem] 2xl:min-w-[15vw]",
            Quantity: "min-w-[10rem] 2xl:min-w-[10vw]",
            "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
            "Delivery Status": "min-w-[15rem] 2xl:min-w-[15vw]",
            Total: "min-w-[10rem] 2xl:min-w-[10vw]",
            "Payment Status": "min-w-[15rem] 2xl:min-w-[15vw]",
            Action: "min-w-[8rem] 2xl:min-w-[8vw]",
          }}
          headers={[
            "Order ID",
            "Customer",
            "Product(S)",
            "Quantity",
            "Order Date",
            "Delivery Status",
            "Total",
            "Payment Status",
            "Action",
          ]}
          data={productData}
          renderCell={(item, header) => {
            switch (header) {
              case "Order ID":
                return item.id;
              case "Customer":
                return item?.name;
              case "Product(S)":
                return item.products;
              case "Quantity":
                return item.Quantity;
              case "Order Date":
                return formatDateTime(item.created_at, "date");
              case "Delivery Status":
                return (
                  <span
                    className={
                      item.deliveryMethod === "Delivered"
                        ? "text-green-500"
                        : item.deliveryMethod === "Cancelled"
                        ? "text-red-500"
                        : "text-yellow-500"
                    }
                  >
                    {item.deliveryMethod}
                  </span>
                );
              case "Total":
                return `$${item.totalAmount}`;
              case "Payment Status":
                return (
                  <span
                    className={
                      item.paymentStatus === "Paid"
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  >
                    {item.paymentStatus}
                  </span>
                );
              case "Action":
                return (
                  <div className="flex justify-around items-center">
                    <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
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
