"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { PaginationControls, VendorHeadingTitle } from "@/components";
import { useVendorMyBookingQuery } from "@/services";
import { ToastContainer } from "react-toastify";
import * as XLSX from "xlsx";

/**
 * MyBooking Component
 *
 * This component manages the inventory data, including filtering, PaginationControls, and exporting data.
 *
 * Features:
 * - Filters products based on search input.
 * - Paginates the product list.
 * - Exports filtered products as a JSON file.
 */

export function MyBooking() {
  // Fetch booking data using custom hook
  const { isError, isLoading, data, RefetchMyBooking } =
    useVendorMyBookingQuery();

  // Memoize the productData to prevent unnecessary recalculations
  const productData = useMemo(() => data ?? [], [data]);
  const hasNoData = !productData;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // State for filters and PaginationControls
  const [filters, setFilters] = useState({
    orderId: "",
    customerName: "",
    serviceName: "",
    orderDate: "",
    status: "",
    search: "",
  });
  const [page, setPage] = useState(1);
  const pageSize = 5;

  /**
   * Filters the data based on search input
   */
  const filteredProducts = useMemo(() => {
    if (!data) return [];
    const searchTerm = filters.search?.toLowerCase() || "";
    const statusFilter = filters.status || "";

    return data.filter((service) => {
      const matchesSearch = searchTerm
        ? service?.customerName?.toLowerCase().includes(searchTerm) ||
          service?.serviceName?.toLowerCase().includes(searchTerm) ||
          service?.orderId?.toLowerCase().includes(searchTerm) ||
          service?.orderDate?.toString().toLowerCase().includes(searchTerm)
        : true;

      const matchesStatus = statusFilter
        ? service?.orderBookStatus === statusFilter
        : true;

      return matchesSearch && matchesStatus;
    });
  }, [data, filters]);

  /**
   * Returns paginated data based on current page
   */
  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice((page - 1) * pageSize, page * pageSize);
  }, [filteredProducts, page]);

  /**
   * Calculates total number of pages
   */
  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  /**
   * Handles change in any filter field
   * @param e - Input change event
   */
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

  /**
   * Exports the filtered products list as a JSON file
   */
  const handleExport = () => {
    const transformedData = filteredProducts.map((item, index) => ({
      "Sr. No": index + 1,
      "Order ID": item?.orderId || "",
      Customer: item?.customerName || "",
      Service: item?.serviceName || "",
      "Order Date": item?.orderDate || "",
      Status: item?.orderBookStatus || "",
      "Total Amount (AED)": item?.totalAmount || "0",
    }));

    const worksheet = XLSX.utils.json_to_sheet(transformedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Recent Orders");
    XLSX.writeFile(workbook, "RecentOrders.xlsx");
  };

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]  ">
      <VendorHeadingTitle
        title="My Booking"
        breadcrumbs={[
          { label: "Dashboard", href: "#" },
          { label: "My Booking" },
        ]}
      />
      <div className="bg-white rounded-lg shadow-md p-5">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
        />
        {/* Product Table */}
        <TableComponent
          myBookingListProducts={paginatedProducts}
          MyBookingRefetch={RefetchMyBooking}
          shouldRenderFallback={shouldRenderFallback}
        />
        {/* PaginationControls Component */}
        <PaginationControls page={page} setPage={setPage} totalPages={totalPages} />
      </div>
      <ToastContainer />
    </div>
  );
}
