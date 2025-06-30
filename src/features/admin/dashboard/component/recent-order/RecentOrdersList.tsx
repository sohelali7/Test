"use client"; // Enables client-side rendering in Next.js

import { useMemo, useState } from "react"; // Importing hooks for state management and memoization
import { Table, TableFilterButton, PaginationControls } from "@/components"; // Importing custom table components
import { IoEyeOutline } from "react-icons/io5"; // Importing the "view" icon
import { FiEdit } from "react-icons/fi"; // Importing the "edit" icon
import { useVendorGetRecentOrderQuery } from "@/services"; // Importing API hook for fetching recent orders
import { formatDateTime } from "@/utils"; // Importing utility function to format dates
import * as XLSX from "xlsx";

// Component: Displays recent orders in a table format
export const RecentOrdersList = () => {
  // Fetching recent orders from the API
  const { isError, isLoading, data } = useVendorGetRecentOrderQuery();
  // Memoize productData to avoid unnecessary recomputations
  const productData = useMemo(() => data ?? [], [data]);
  const hasNoData = !productData; // Check if there are no orders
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
  const pageSize = 5; // Number of items per page
  // Toggle switch state
  const [selectedOption, setSelectedOption] = useState("Order");
  // Filtering data based on search input
  const filteredProducts = useMemo(
    () =>
      productData.filter((product) =>
        filters.search
          ? product?.name
              .toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            product.category
              ?.toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
            product.created_at.includes(filters.search)
          : true
      ),
    [productData, filters]
  );

  // Paginating the filtered data
  const paginatedProducts = useMemo(
    () => filteredProducts.slice((page - 1) * pageSize, page * pageSize),
    [filteredProducts, page]
  );

  // Calculate total pages for PaginationControls
  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  // Function: Handles filter input changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Function: Exports filtered data as JSON
  const filterStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  };

  // Export to Excel
  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredProducts);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
    XLSX.writeFile(workbook, "users.xlsx");
  };

  // If there is no data, show loading or empty message
  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-5 mt-5">
      {/* Section Title */}
      <h3 className="font-semibold text-[1.2rem] 2xl:text-[1.2vw] mb-[1rem] 2xl:mb-[1vw]">
        Recent Orders
      </h3>

      {/* Table Filters (Search, Export, etc.) */}
      <TableFilterButton
        filters={filters}
        handleFilterChange={handleFilterChange}
        handleExport={handleExport}
        showSwitch={true}
        switchOptions={["Order", "Booking"]}
        selectedSwitch={selectedOption}
        onSwitchChange={(val) => setSelectedOption(val)}
        filterStatus={filterStatus}
      />

      {/* Table Component */}
      <Table
        headerStyles={{
          "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
          Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
          "Product": "min-w-[15rem] 2xl:min-w-[15vw]",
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
        data={paginatedProducts}
        // Rendering table cells dynamically based on column header
        renderCell={(item, header) => {
          switch (header) {
            case "Order ID":
              return item.id;
            case "Customer":
              return item?.name;
            case "Product":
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
              return `AED${item.totalAmount}`;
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
                  {/* View Order Button */}
                  <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  {/* Edit Order Button */}
                  <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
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
