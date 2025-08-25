"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { PaginationControls, VendorHeadingTitle } from "@/components";
import { useAuthStore, useProductManagementListQuery } from "@/services";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import { formatDate } from "@/services/apis/helpers";

/**
 * ProductManagement Component
 *
 * This component manages the inventory data, including filtering, PaginationControls, and exporting data.
 *
 * Features:
 * - Filters products based on search input.
 * - Paginates the product list.
 * - Exports filtered products as a JSON file.
 */
export function ProductManagement() {
  const route = useRouter();
  const { isError, isLoading, data, ProductManagementListRefetch } =
    useProductManagementListQuery();

  const serviceData = useMemo(() => data ?? [], [data]);

  const hasNoData = !serviceData;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const [filters, setFilters] = useState({
    Orderid: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filteredProducts = useMemo(() => {
    if (!serviceData) return [];

    return serviceData.filter((product) => {
      const searchTerm = filters.search?.toLowerCase() || "";

      const matchesSearch = searchTerm
        ? product.productId?.toLowerCase().includes(searchTerm) ||
          product.name?.toLowerCase().includes(searchTerm) ||
          product.price?.toString().includes(filters.search) ||
          product.quantity?.toString().includes(filters.search) ||
          product.offer?.toString().includes(filters.search) ||
          product.stockQuantity?.toString().includes(filters.search)
        : true;

      const matchesStatus = filters.status
        ? product.status?.toLowerCase() === filters.status.toLowerCase()
        : true;

      return matchesSearch && matchesStatus;
    });
  }, [serviceData, filters]);

  /**
   * Paginates the filtered product list.
   * Ensures that only a specific number of products are displayed per page.
   */
  const paginatedProducts = useMemo(
    () => filteredProducts.slice((page - 1) * pageSize, page * pageSize),
    [filteredProducts, page]
  );
  // Calculate the total number of pages for PaginationControls
  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  /**
   * Handles changes in filter inputs and updates the state accordingly.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The event object for input change
   */

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  /**
   * Exports the filtered product data as a JSON file.
   * Generates a downloadable JSON file containing the currently filtered products.
   */
  // Updated filterStatus function: just update filters.status in state
  const filterStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  };

  // Export to Excel
  const handleExport = () => {
    const transformedData = filteredProducts.map((item, index) => ({
      "Sr. No": index + 1,
      "Product ID": item?.productId || "",
      "Product Name": item?.name || "",
      Category: item?.category?.name || "",
      Quantity: item?.quantity || 0,
      "Price (AED)": item?.price || 0,
      "Offers (%)": item?.discount || 0,
      "Date Added": item?.created_at ? formatDate(item?.created_at) : "",
      Status:
        item?.status === "Delivered"
          ? "Delivered"
          : item?.status === "Cancelled"
          ? "Cancelled"
          : item?.status || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(transformedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Products Management");
    XLSX.writeFile(workbook, "Products Management.xlsx");
  };

  const { activeSession } = useAuthStore();
  const handleNavigate = () => {
    const role = (activeSession?.user?.role as "admin" | "vendor") || "vendor"; // fallback safe
    const basePath = role === "admin" ? "admin" : "vendor";
    route.push(`/${basePath}/add-product`);
  };

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading data...</p>;
  }

  return (
    <div className="bg-cardGray px-4 md:px-10 md:py-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      {/* Page Title and Breadcrumbs */}
      <VendorHeadingTitle
        title="Product Management"
        breadcrumbs={[
          { label: "Dashboard", href: "#" },
          { label: "Product Management" },
        ]}
        showButton={true}
        buttonTitle="Add Product"
        onClick={handleNavigate}
      />
      {/* Main Content Section */}
      <div className="bg-white rounded-lg shadow-md p-5">
        {/* Filter Component */}
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
        />
        {/* Product Table */}
        <TableComponent
          paginatedProducts={paginatedProducts}
          shouldRenderFallback={shouldRenderFallback}
          ProductManagementListRefetch={ProductManagementListRefetch}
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
}
