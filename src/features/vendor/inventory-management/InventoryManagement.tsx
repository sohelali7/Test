"use client";
import { useMemo, useState } from "react";
import { productData } from "@/constants";
import { Filters, TableComponent } from "./components";
import { Pagination, VendorHeadingTitle } from "@/components";

export function InventoryManagement() {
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

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return productData.filter((product) =>
      filters.search
        ? product.customer
            .toLowerCase()
            .includes(filters.search.toLowerCase()) ||
          product.category
            ?.toLowerCase()
            .includes(filters.search.toLowerCase()) ||
          product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
          product.orderDate.includes(filters.search)
        : true
    );
  }, [filters]);

  // Pagination logic
  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice((page - 1) * pageSize, page * pageSize);
  }, [filteredProducts, page]);

  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  // Handle filter changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle export function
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
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title="Vendor Dashboard"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Vendors", href: "/vendors" },
          { label: "Dashboard" },
        ]}
        showButton={true}
        buttonTitle="Add Vendor"
      />

      <div className="bg-white rounded-lg shadow-md p-5">
        {/* Reusable Filters Component */}
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
        />

        {/* Table Component */}
        <TableComponent paginatedProducts={paginatedProducts} />

        {/* Reusable Pagination Component */}
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
