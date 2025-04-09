"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { Button, Pagination, VendorHeadingTitle } from "@/components";
import { useProductManagementListQuery } from "@/services";
import { useRouter } from "next/navigation";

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
export function AdminProductManagement() {
  const route = useRouter();
  const { isError, isLoading, data } = useProductManagementListQuery();

  const serviceData = data ?? []; // Ensure it's always an array
  const hasNoData = serviceData.length === 0;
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

  const filteredProducts = useMemo(
    () =>
      serviceData.filter((product) =>
        filters.search
          ? product.id.toLowerCase().includes(filters.search.toLowerCase()) ||
            product.name
              ?.toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
            product.created_at.includes(filters.search)
          : true
      ),
    [serviceData, filters]
  );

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
  const handleNavigate = () => {
    route.push("/vendor/add-product");
  };
  if (!shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }
  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw] ">
      {/* heading title and buttons */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Product Management"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Product Management" },
          ]}
        />{" "}
        <div className="flex flex-wrap gap-2">
          <div className="relative w-48">
            <select className="w-full  border border-gray-300 rounded px-3 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option>Select Vendor</option>
              <option>Vendor A</option>
              <option>Vendor B</option>
            </select>
          </div>
          <Button
            customeclass=""
            variant="purple"
            title="Add Product"
            onClick={handleNavigate}
          />
        </div>
      </div>
      {/* Main Content Section */}
      <div className="bg-white rounded-lg shadow-md p-5">
        {/* Filter Component */}
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
        />
        {/* Product Table */}
        <TableComponent
          paginatedProducts={paginatedProducts}
          VendorProductRefetch={function (): void {
            throw new Error("Function not implemented.");
          }}
        />
        {/* Pagination Component */}
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
