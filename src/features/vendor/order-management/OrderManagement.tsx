"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { VendorHeadingTitle } from "@/components";
import { useVendorGetOrderQuery } from "@/services";
import * as XLSX from "xlsx";
import { PaginationControls } from "@/components/pagination/Pagination";

/**
 * OrderManagement Component
 *
 * This component manages the inventory data, including filtering, PaginationControls, and exporting data.
 *
 * Features:
 * - Filters products based on search input.
 * - Paginates the product list.
 * - Exports filtered products as a JSON file.
 */
export function OrderManagement() {
  const {
    isError,
    isLoading,
    data,
    //  RefetchGetOrder
  } = useVendorGetOrderQuery();
  const productData = useMemo(() => data ?? [], [data]);
  const hasNoData = productData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const [filters, setFilters] = useState({
    Orderid: "",
    orderNumber: "",
    Customer: "",
    category: "",
    quantity: "",
    products: "",
    status: "",
    search: "",
  });
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filteredProducts = useMemo(() => {
    const searchTerm = filters.search?.toLowerCase() || "";
    const statusFilter = filters.status || "";

    return productData.filter((product) => {
      const matchesSearch = searchTerm
        ? product?.customerId?.name?.toLowerCase().includes(searchTerm) ||
          product?.orderNumber?.toLowerCase().includes(searchTerm) ||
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
    const transformedData = filteredProducts.map((item, index) => ({
      "Sr. No": index + 1,
      "Order ID": item.orderNumber || "",
      Customer: item?.customerId?.name || "",
      Product: item?.orderItems[0]?.productId?.name || "",
      Quantity: item?.orderItems[0]?.quantity || "",
      "Order Date": item?.created_at
        ? new Date(item.created_at)
            .toLocaleDateString("en-GB")
            .replaceAll("/", "-")
        : "",
      "Delivery Status": item?.orderStatus || "",
      "Total Amount (AED)": item?.totalAmount || "0",
      "Payment Status": item?.paymentStatus || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(transformedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Recent Orders");
    XLSX.writeFile(workbook, "RecentOrders.xlsx");
  };

  function filterStatus(status: string): void {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  }

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]  ">
      <VendorHeadingTitle
        title="Order Management"
        breadcrumbs={[
          { label: "Dashboard", href: "/vendor" },
          { label: "Order Management" },
        ]}
      />
      <div className="bg-white rounded-lg shadow-md p-5">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
        />
        <TableComponent
          paginatedProducts={paginatedProducts}
          //  VendorRefetchGetOrder={VendorRefetchGetOrder}
          shouldRenderFallback={shouldRenderFallback}
        />
        <PaginationControls
          page={page}
          setPage={setPage}
          totalPages={totalPages}
          hasData={filteredProducts.length > 0}
        />
      </div>
    </div>
  );
}
