"use client";

import { useMemo, useState } from "react";
import { Table, VendorHeadingTitle, PaginationControls } from "@/components";
import { useAdminRefundQuery, useAuthStore } from "@/services";
import * as XLSX from "xlsx";
import { Filters } from "./component";
import { useRouter } from "next/navigation";
// Component: Displays recent orders in a table format

export const RefundReturn = () => {
  const { isError, isLoading, data } = useAdminRefundQuery();
  const refundData = data || [];
  const hasNoData = refundData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // State for filtering table data
  const [filters, setFilters] = useState({
    search: "",
    customer: "",
    id: "",
    status: "",
    name: "",
  });

  const router = useRouter();
  const { activeSession } = useAuthStore();
  const roleData = activeSession?.user?.role;
  type UserRole = "admin" | "vendor";

  const handleRefundNavigate = (id: string, role: UserRole) => {
    const basePath = role === "admin" ? "admin" : "vendor";
    router.push(`/${basePath}/refund-return/${id}`);
  };

  // const handleRefundNavigate = (id:string)=>{
  //   router.push(`/admin/refund-return/${id}`);
  // }

  // State for pagination
  const [page, setPage] = useState(1);
  const pageSize = 5; // Number of items per page

  // Filtering data based on search input
  const filteredServices =
    filters.search.trim() === "" && filters.status.trim() === ""
      ? refundData
      : refundData.filter((items) => {
          const search = filters.search.toLowerCase();
          const statusFilter = filters.status.toLowerCase();

          const matchesSearch =
            search === "" ||
            (items?.customer?.name || "").toLowerCase().includes(search) ||
            (items?.product?.name || "").toLowerCase().includes(search) ||
            (items?.id || "").toLowerCase().includes(search) ||
            (items?.created_at || "").toLowerCase().includes(search);

          const matchesStatus =
            statusFilter === "" ||
            (items?.status || "").toLowerCase().includes(statusFilter);

          return matchesSearch && matchesStatus;
        });

  // Paginating the filtered data
  const paginatedProducts = useMemo(
    () => filteredServices.slice((page - 1) * pageSize, page * pageSize),
    [filteredServices, page]
  );

  // Calculate total pages for PaginationControls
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
    const transformedData = filteredServices.map((item, index) => {
      return {
        "Sr. No": index + 1,
        "Request Id": item?.id || "",
        "Customer Name": item?.customer?.name || "",
        "Product Name": item?.product?.name || "",
        Reason: item?.reason || "",
        "Request Date": item?.requestDate
          ? new Date(item?.requestDate)
              .toLocaleDateString("en-GB")
              .replaceAll("/", "-")
          : "",
        Status: item?.status || "",
        "Refund Method": item?.refundMethod || "",
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(transformedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Refund Data");
    XLSX.writeFile(workbook, "Refund-Data.xlsx");
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Sr. No": "id",
    Customer: "customer",
    "Product Name": "product",
    Reason: "reason",
    "Request Date": "requestDate",
    Status: "status",
    // "Request Id": "id",
    // "Refund Method": "refundMethod",
  };

  if (shouldRenderFallback) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-gray-600">
        <p className="text-lg font-semibold mb-1">
          {isLoading
            ? "Loading data..."
            : isError
            ? "Something went wrong."
            : "No records available."}
        </p>
        <p className="text-sm">
          {isLoading
            ? "Please wait while we fetch your data."
            : isError
            ? "Unable to load refund & return data. Please try again."
            : "Add a new refund or return request to see it here."}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] h-full ">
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
        <Filters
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
            "Sr. No": "min-w-[8rem] 2xl:min-w-[10vw]",
            // "Request Id": "min-w-[10rem] 2xl:min-w-[10vw]",
            Customer: "min-w-[12rem] 2xl:min-w-[15vw]",
            "Product Name": "min-w-[15rem] 2xl:min-w-[15vw]",
            Reason: "min-w-[15rem] 2xl:min-w-[15vw]",
            "Request Date": "min-w-[10rem] 2xl:min-w-[15vw]",
            Status: "min-w-[10rem] 2xl:min-w-[15vw]",
            // "Refund Method": "min-w-[15rem] 2xl:min-w-[10vw]",
            Action: "min-w-[10rem] 2xl:min-w-[10vw]",
          }}
          headers={[
            "Sr. No",
            // "Request Id",
            "Customer",
            "Product Name",
            "Reason",
            "Request Date",
            "Status",
            // "Refund Method",
            "Action",
          ]}
          sortable={[
            "Sr. No",
            // "Request Id",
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

          renderCell={(item, header, index) => {
            switch (header) {
              case "Sr. No":
                return index + 1;
              // case "Request Id":
              //   return item.id;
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
                        ? "text-cardGreen"
                        : item.status === "Rejected"
                        ? "text-darkOrange"
                        : item.status === "Refunded"
                        ? "text-lightOrange"
                        : item.status === "Pending"
                        ? "text-yellow-500"
                        : ""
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
                    <span
                      className="text-purple-600 text-[1rem] 2xl:text-[1vw] underline cursor-pointer"
                      onClick={() =>
                        handleRefundNavigate(item?.id, roleData as UserRole)
                      }
                    >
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
                    <span
                      className="text-purple-600 text-[1rem] 2xl:text-[1vw] underline cursor-pointer"
                      onClick={() =>
                        handleRefundNavigate(item?.id, roleData as UserRole)
                      }
                    >
                      Process Refund
                    </span>
                  );
                }

              default:
                return null;
            }
          }}
        />

        {/* PaginationControls Component */}
        <PaginationControls
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
};
