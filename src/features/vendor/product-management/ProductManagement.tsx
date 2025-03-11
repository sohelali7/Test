"use client";
import { useMemo, useState } from "react";
// import { productData } from "@/constants";
import { Filters, Pagination, TableComponent } from "./components";
import { VendorHeadingTitle } from "@/components";
import { useProductManagementListQuery } from "@/services";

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

  const { isError, isLoading, data } = useProductManagementListQuery();
    
    const serviceData = data ?? []; // Ensure it's always an array
    const hasNoData = serviceData.length === 0;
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

  const filteredProducts = useMemo(
    () =>
      serviceData.filter((product) =>
        filters.search
          ? product.id
              .toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            product.name
              ?.toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
            product.created_at.includes(filters.search)
          : true
      ),
    [serviceData,filters]
  );
  const paginatedProducts = useMemo(
    () => filteredProducts.slice((page - 1) * pageSize, page * pageSize),
    [filteredProducts, page]
  );
  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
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
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw] ">
      <VendorHeadingTitle
              title="Product Management"
              breadcrumbs={[
                { label: "Dashboard", href: "#" },
                { label: "Product Management", },
              ]}
            />
      <div className="bg-white rounded-lg shadow-md p-5">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
        />
        <TableComponent paginatedProducts={paginatedProducts} />
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
