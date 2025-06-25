"use client";

import { useMemo, useState } from "react";
import {
  Table,
  TableFilterButton,
  VendorHeadingTitle,
  VendorTablePagination,
} from "@/components";
import { useAdminRefundQuery } from "@/services";
import * as XLSX from "xlsx";
// Component: Displays recent orders in a table format

export const RefundReturn = () => {
  const { isError, isLoading, data } = useAdminRefundQuery();
  const refundData = data || [];
  const hasNoData = !refundData;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log("eeeeeeeee--->",refundData)

  // State for filtering table data
  const [filters, setFilters] = useState({
    search: "",
    customer: "",
    id: "",
    status: "",
    name: "",
  });

  // State for pagination
  const [page, setPage] = useState(1);
  const pageSize = 5; // Number of items per page

  // Filtering data based on search input
  const filteredServices =
    filters.search.trim() === ""
      ? refundData
      : refundData.filter((items) => {
          const search = filters.search.toLowerCase();
          return (
            items?.customer?.name?.toLowerCase().includes(search) ||
            items?.product?.name?.toLowerCase().includes(search) ||
            items?.id?.toLowerCase().includes(search) ||
            items?.created_at?.toLowerCase()?.includes(search)
          );
        });


  // Paginating the filtered data
  const paginatedProducts = useMemo(
    () => filteredServices.slice((page - 1) * pageSize, page * pageSize),
    [filteredServices, page]
  );

  // Calculate total pages for pagination
  const totalPages = Math.ceil(filteredServices.length / pageSize);

  // Function: Handles filter input changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const filterStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  };

  // Export to Excel
  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredServices);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
    XLSX.writeFile(workbook, "users.xlsx");
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Request Id ": "id",
    customer: "customer",
    "product Name": "product",
    Reason: "reason",
    "Request Date": "requestDate",
    Status: "status",
    // "Refund Method": "refundMethod",
  };
  console.log("ppp", paginatedProducts);
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] ">
      {/* heading title and buttons */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Refund & Return"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Refund & Return" },
          ]}
        />
      </div>
      {/* //service table */}
      <div className="bg-white rounded-lg shadow-md p-5 mt-5">
        {/* Table Filters (Search, Export, etc.) */}
        <TableFilterButton
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
        />

        {/* Table Component */}
        <Table
          columnKeyMap={columnKeyMap}
          variant="short"
          headerStyles={{
            "Request Id": "min-w-[10rem] 2xl:min-w-[10vw]",
            Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
            "Product Name": "min-w-[15rem] 2xl:min-w-[15vw]",
            Reason: "min-w-[15rem] 2xl:min-w-[15vw]",
            "Request Date": "min-w-[10rem] 2xl:min-w-[15vw]",
            Status: "min-w-[10rem] 2xl:min-w-[15vw]",
            // "Refund Method": "min-w-[15rem] 2xl:min-w-[10vw]",
            Action: "min-w-[10rem] 2xl:min-w-[10vw]",
          }}
          headers={[
            "Request Id",
            "Customer",
            "Product Name",
            "Reason",
            "Request Date",
            "Status",
            // "Refund Method",
            "Action",
          ]}
          sortable={[
            "Request Id",
            "Customer",
            "Product Name",
            "Reason",
            "Request Date",
            "Status",
            // "Refund Method",
            "Action",
          ]}
          data={paginatedProducts}
          // Rendering table cells dynamically based on column header
          
          renderCell={(item, header) => {
            console.log(item)
            if (shouldRenderFallback) {
              return (
                <p className="text-center py-10">
                  Loading or no data available...
                </p>
              );
            }
            switch (header) {
              case "Request Id":
                return item.id;

              case "Customer":
                return item?.customer?.name;

              case "Product Name":
                return item?.product?.name;

              case "Reason":
                return item?.reason;

              case "Request Date":
                return item?.requestDate
                  ? new Date(item.requestDate)
                      .toLocaleDateString("en-GB")
                      .replaceAll("/", "-")
                  : "-";

              case "Status":
                return (
                  <span
                    className={
                      item.status === "Approved"
                        ? "text-blue-500"
                        : item.status === "Rejected"
                        ? "text-red-500"
                        : item.status === "Refunded"
                        ? "text-green-600"
                        : item.status === "Pending"
                        ? "text-yellow-500"
                        :""
                    }
                  >
                    {item.status}
                  </span>
                );

              // case "Refund Method":
              //   return item?.refundMethod;

              case "Action":
                if (item.status === "Rejected") {
                  return (
                    <span className="text-customLightPurple text-[1rem] 2xl:text-[1vw] underline cursor-pointer">
                      View Details
                    </span>
                  );
                }

                if (item.status === "Approved") {
                  return (
                    <span className="text-purple-600 text-[1rem] 2xl:text-[1vw] underline cursor-pointer">
                      Process Refund
                    </span>
                  );
                }

                if (item.status === "Refunded") {
                  return (
                    <span className="text-green-600 text-[1rem] 2xl:text-[1vw] underline cursor-pointer">
                      Download Receipt
                    </span>
                  );
                }

                if (item.status === "Pending") {
                  return (
                    <span className="text-purple-600 text-[1rem] 2xl:text-[1vw] underline cursor-pointer">
                      Process Refund
                    </span>
                  );
                }

              default:
                return null;
            }
            
          }}
        />

        {/* Pagination Component */}
        <VendorTablePagination
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
};
