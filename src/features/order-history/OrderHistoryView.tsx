"use client";

import { useState } from "react";
import { Table } from "@/components";
import { Pagination } from "./components";
import { useRouter } from "next/navigation";
import { IOrderHistory } from "@/services";
import { useOrderHistoryQuery } from "@/services/apis/clients/community-client/query-hooks/useOrderHistoryQuery";
import { formatDateTime } from "@/utils";

/**
 * OrderHistoryView component renders the order history table with pagination.
 *
 * @returns JSX element for the order history table.useOrderHistoryQuery
 */
export function OrderHistoryView() {
  const router = useRouter();
  const entriesPerPage: number = 5;
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { isError, isLoading, data } = useOrderHistoryQuery();
  const ordersHistoryData = data ?? [];
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);

  // if (shouldRenderFallback) {
  //   // return <p className="text-center py-10">Loading or no data available...</p>;
  // }

  // Calculate total pages
  const totalPages: number = Math.ceil(
    ordersHistoryData.length / entriesPerPage
  );

  // Get data for the current page
  const currentData: IOrderHistory[] = ordersHistoryData?.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  const handleNavigate = (orderHistoryId: string) => {
    // Navigate to the next page
    router.push(`/customer/order-history/${orderHistoryId}`);
  };

  return (
    <div>
      <div>
        <h2 className="text-[1.2rem] 2xl:text-[1.5vw] font-semibold text-purple-700 mb-4">
          Order History
        </h2>

        <Table
          /**
           * Header styles for table columns.
           */
          headerStyles={{
            orderId: "min-w-[14rem] 2xl:min-w-[14vw]",
            Date: "min-w-[8rem] 2xl:min-w-[10vw]",
            Total: "min-w-[8rem] 2xl:min-w-[8vw]",
            Status: "min-w-[8rem] 2xl:min-w-[12vw]",
            Action: "min-w-[5rem] 2xl:min-w-[8vw]",
          }}
          /**
           * Headers for the table.
           */
          headers={["Order ID", "Date", "Total", "Status", "Action"]}
          /**
           * Data for the current page.
           */
          data={currentData}
          /**
           * Function to render table cells based on column headers.
           */
          renderCell={(
            item: IOrderHistory,
            header: string
          ): JSX.Element | string | null => {
            switch (header) {
              case "Order ID":
                return item.orderNumber;
              case "Date":
                return formatDateTime(item.created_at, "date");
              case "Total":
                return `AED${(+item.totalAmount || 0).toFixed(2)}`;
              case "Status":
                return (
                  <span
                    className={
                      item.orderStatus === "PENDING"
                        ? "text-lightOrange"
                        : item.orderStatus === "PROCESSING"
                        ? "text-green-400"
                        : item.orderStatus === "ON_THE_WAY"
                        ? "text-blue-500"
                        : item.orderStatus === "COMPLETED"
                        ? "text-limeGreen"
                        : ""
                    }
                    //                 | "PENDING"
                    // | "PROCESSING"
                    // | "ON_THE_WAY"
                    // | "COMPLETED"
                    // | string;
                  >
                    {item.orderStatus}
                  </span>
                );
              case "Action":
                return (
                  <p
                    className="text-blue-500 hover:underline cursor-pointer"
                    onClick={() => handleNavigate(item?.id)}
                  >
                    View
                  </p>
                );
              default:
                return null;
            }
          }}
        />
      </div>
      {/* Pagination Component */}
      <div className="mt-4">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page: number) => setCurrentPage(page)}
        />
      </div>
    </div>
  );
}
