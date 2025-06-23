"use client";
import { useMemo, useState } from "react";
import { Filters, Pagination, TableComponent } from "./components";
import { VendorHeadingTitle } from "@/components";
import { useVendorMyBookingQuery } from "@/services";
import { ToastContainer } from "react-toastify";

/**
 * MyBooking Component
 *
 * This component manages the inventory data, including filtering, pagination, and exporting data.
 *
 * Features:
 * - Filters products based on search input.
 * - Paginates the product list.
 * - Exports filtered products as a JSON file.
 */


export function MyBooking() {
 // Fetch booking data using custom hook
 const { isError, isLoading, data,RefetchMyBooking } = useVendorMyBookingQuery();

  // Memoize the productData to prevent unnecessary recalculations
  const productData = useMemo(() => data ?? [], [data]);
  const hasNoData = !productData;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  
 // State for filters and pagination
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
   return data.filter((service) =>
     filters.search
       ? service.customerName
           .toLowerCase()
           .includes(filters.search.toLowerCase()) ||
         service.serviceName
           ?.toLowerCase()
           .includes(filters.search.toLowerCase()) ||
         service.orderId
           ?.toLowerCase()
           .includes(filters.search.toLowerCase()) ||
         service?.orderDate?.includes(filters.search)
       : true
   );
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
   const dataStr = JSON.stringify(filteredProducts, null, 2);
   const blob = new Blob([dataStr], { type: "application/json" });
   const url = URL.createObjectURL(blob);
   const a = document.createElement("a");
   a.href = url;
   a.download = "products.json";
   a.click();
   URL.revokeObjectURL(url);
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
        {/* Pagination Component */}
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
      <ToastContainer />
    </div>
  );
}
