"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { Pagination, VendorHeadingTitle } from "@/components";
import { useProductManagementListQuery } from "@/services";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";

/**
 * ProductManagement Component
 *
 * This component manages the inventory data, including filtering, pagination, and exporting data.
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

  const serviceData = data ?? []; // Ensure it's always an array
  const hasNoData = !serviceData;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);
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
        ? product.id?.toLowerCase().includes(searchTerm) ||
          product.name?.toLowerCase().includes(searchTerm) ||
          product.price?.toString().includes(filters.search)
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
  // Calculate the total number of pages for pagination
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
    const worksheet = XLSX.utils.json_to_sheet(filteredProducts);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
    XLSX.writeFile(workbook, "users.xlsx");
  };
  const handleNavigate = () => {
    route.push("/admin/add-product");
  };

  // if (shouldRenderFallback) {
  //   return <p className="text-center py-10">Loading or no data available...</p>;
  // }
  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw] ">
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
        {/* Pagination Component */}
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
