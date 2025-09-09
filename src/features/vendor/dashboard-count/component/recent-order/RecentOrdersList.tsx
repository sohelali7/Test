"use client";

import { useMemo, useState } from "react";
import { Table } from "@/components";
import { IoEyeOutline } from "react-icons/io5";
import { useVendorGetRecentOrderQuery } from "@/services";
import { formatDateTime } from "@/utils";
import * as XLSX from "xlsx";
import { useRouter } from "next/navigation";
import { PaginationControls } from "@/components/table-pagination";
import { Filters } from "../exportandfilert";

export const RecentOrdersList = () => {
  // Fetching recent orders from the API
  const { isError, isLoading, data } = useVendorGetRecentOrderQuery();
  const productData = useMemo(() => data ?? [], [data]); // If data is null, assign an empty array
  const hasNoData = productData.length === 0; // Check if there are no orders
  const shouldRenderFallback = isLoading || isError || hasNoData; // Show fallback if loading, error, or no data

  // State for filtering table data
  const [filters, setFilters] = useState({
    Orderid: "",
    name: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });

  // State for PaginationControls
  const [page, setPage] = useState(1);
  const router = useRouter();
  const pageSize = 5; // Number of items per page
  // Filtering data based on search input
  const filteredProducts = useMemo(() => {
    const searchTerm = filters.search?.toLowerCase() || "";
    const statusFilter = filters.status || "";

    return productData.filter((product) => {
      const matchesSearch = searchTerm
        ? product?.customerId?.name?.toLowerCase().includes(searchTerm) ||
          product?.category?.toLowerCase().includes(searchTerm) ||
          product?.orderNumber?.toLowerCase().includes(searchTerm) ||
          product?.orderStatus?.toLowerCase().includes(searchTerm) ||
          product?.orderItems[0]?.productId?.name
            ?.toLowerCase()
            .includes(searchTerm) ||
          product?.orderItems[0]?.quantity
            ?.toString()
            .toLowerCase()
            .includes(searchTerm) ||
          product?.id?.toLowerCase().includes(searchTerm)
        : true;

      const matchesStatus = statusFilter
        ? product?.orderStatus === statusFilter
        : true;

      return matchesSearch && matchesStatus;
    });
  }, [productData, filters]);

  // Paginating the filtered data
  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice((page - 1) * pageSize, page * pageSize);
  }, [filteredProducts, page]);

  // Calculate total pages for PaginationControls
  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  // Function: Handles filter input changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Function: Exports filtered data as Excel
  const handleExport = () => {
    const exportData = filteredProducts.map((item) => ({
      "Order ID": item.orderNumber,
      Customer: item?.customerId?.name || "",
      Product: item.orderItems[0]?.productId?.name || "",
      Quantity: item.orderItems[0]?.quantity || "",
      "Order Date": formatDateTime(item.created_at, "date"),
      "Delivery Status": item.orderStatus,
      Total: item.totalAmount != null ? `AED ${item.totalAmount}` : "Null",
      "Payment Status": item.paymentStatus,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Recent Orders");
    XLSX.writeFile(workbook, "Recent Orders.xlsx");
  };

  function filterStatus(status: string): void {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  }
  const handleNavigate = (id: string) => {
    router.push(`/vendor/orders/${id}`);
  };
  // If there is no data, show loading or empty message
  if (shouldRenderFallback) {
    return <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />;
  }
  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    // "Request Id ": "id",
    "Order ID": "orderNumber",
    Customer: "customerId",
    Product: "orderItems",
    // Quantity: "orderItems[0]?.quantity",
    "Order Date": "created_at",
    "Delivery Status": "orderStatus",
    Total: "totalAmount",
    "Payment Status": "paymentStatus",
  };
  return (
    <div className="bg-white rounded-lg shadow-md p-5 mt-5">
      {/* Section Title */}
      <h3 className="font-semibold text-[1.2rem] 2xl:text-[1.2vw] mb-[1rem] 2xl:mb-[1vw]">
        Recent Orders
      </h3>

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
          "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
          Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
          Product: "min-w-[15rem] 2xl:min-w-[15vw]",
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
          "Product",
          "Quantity",
          "Order Date",
          "Delivery Status",
          "Total",
          "Payment Status",
          "Action",
        ]}
        sortable={[
          "Order ID",
          "Customer",
          "Product",
          "Quantity",
          "Order Date",
          "Delivery Status",
          "Total",
          "Payment Status",
          "Action",
        ]}
        data={paginatedProducts}
        // Rendering table cells dynamically based on column header
        renderCell={(item, header) => {
          switch (header) {
            case "Order ID":
              return item.orderNumber;
            case "Customer":
              return item?.customerId?.name;
            case "Product":
              const productName = item.orderItems[0]?.productId?.name || "";
              return productName.length > 18
                ? `${productName.slice(0, 18)}...`
                : productName;

            case "Quantity":
              return item?.orderItems[0]?.quantity;
            case "Order Date":
              return formatDateTime(item.created_at, "date");
            case "Delivery Status":
              return (
                <span
                  className={
                    item.orderStatus === "PENDING"
                      ? "text-lightOrange"
                      : item.orderStatus === "PROCESSING"
                      ? "text-limeGreen"
                      : item.orderStatus === "ON_THE_WAY"
                      ? "text-darkBlue"
                      : item.orderStatus === "COMPLETED"
                      ? "text-darkGreen"
                      : ""
                  }
                >
                  {item.orderStatus}
                </span>
              );
            case "Total":
              return item.totalAmount != null
                ? `AED ${item.totalAmount}`
                : "Null";
            case "Payment Status":
              return (
                <span
                  className={
                    item.paymentStatus === "Paid" || item.status === "COMPLETED"
                      ? "text-limeGreen"
                      : "text-red-500"
                  }
                >
                  {item.paymentStatus}
                </span>
              );
            case "Action":
              return (
                <div className="flex justify-around items-center">
                  {/* View Order Button */}
                  <div
                    className=" flex justify-center cursor-pointer text-gray-500"
                    onClick={() => handleNavigate(item.id)}
                  >
                    <IoEyeOutline className=" flex justify-center cursor-pointer text-gray-500 w-[1.3rem] h-[1.3rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
                  </div>
                </div>
              );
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
  );
};
