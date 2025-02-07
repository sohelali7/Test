"use client";

import { Table } from "@/components";
import { ordersHistoryData, Order } from "@/constants";
import { Pagination } from "./conponents";

/**
 * OrderHistoryView component renders the order history table.
 *
 * @returns JSX element for the order history table.
 */
export function OrderHistoryView() {
  /**
   * Function to return color classes based on the order status.
   *
   * @param status The status of the order.
   * @returns The color class for the status.
   */
  const handleStatusColor = (
    status: "Pending" | "In Progress" | "Completed" | "Cancelled"
  ): string => {
    switch (status) {
      case "Pending":
        return "text-blue-500"; // Blue color for Pending
      case "In Progress":
        return "text-orange-500"; // Orange color for In Progress
      case "Completed":
        return "text-green-500"; // Green color for Completed
      case "Cancelled":
        return "text-red-500"; // Red color for Cancelled
      default:
        return ""; // Default if status is unknown
    }
  };
  return (
    <div>
      <h2 className="text-[1.2rem] 2xl:text-[1.5vw] font-semibold text-purple-700 mb-4">
        Edit Your Profile
      </h2>
      <Table
        /**
         * Header styles for table columns.
         * Each key corresponds to the column name, and the value defines the width of the column.
         */
        headerStyles={{
          orderId: "min-w-[14rem] 2xl:min-w-[20vw]",
          date: "min-w-[10rem] 2xl:min-w-[12vw]",
          total: "min-w-[10rem] 2xl:min-w-[14vw]",
          status: "min-w-[12rem] 2xl:min-w-[12vw]",
          Action: "min-w-[6rem] 2xl:min-w-[8vw]",
        }}
        /**
         * Array of headers for the table.
         */
        headers={["Order ID", "Date", "Total", "Status", "Action"]}
        /**
         * Data for the table, coming from the `ordersHistoryData` constant.
         */
        data={ordersHistoryData}
        /**
         * Render cell function determines how to display each data item for a given header.
         *
         * @param item The order data object.
         * @param header The header name that corresponds to the column.
         *
         * @returns The cell content based on the column header.
         */
        renderCell={(
          item: Order,
          header: string
        ): JSX.Element | string | null => {
          switch (header) {
            case "Order ID":
              return item.orderId;
            case "Date":
              return item.date;
            case "Total":
              return `$ ${item.total}`;
            case "Status":
              return (
                <span
                  className={`font-medium ${handleStatusColor(item.status)}`}
                >
                  {item.status}
                </span>
              );
            case "Action":
              return <p className="text-blue-500 hover:underline">View</p>;
            default:
              return null;
          }
        }}
      />
    <div>
      <Pagination/>
    </div>

    </div>
  );
}
