"use client";
import { useMemo, useState } from "react";
import { Filters, Pagination, TableComponent } from "./components";
import { VendorHeadingTitle } from "@/components";
import { useVendorServiceListQuery } from "@/services";

export function VendorServices() {
  const { isError, isLoading, data } = useVendorServiceListQuery();
  
  const serviceData = data ?? []; // Ensure it's always an array
  const hasNoData = serviceData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);

  const [filters, setFilters] = useState({
    id: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });

  const [page, setPage] = useState(1);
  const pageSize = 5;

  // **Filter products based on search criteria**
  const filteredProducts = useMemo(() => {
    return serviceData.filter((product) =>
      filters.search
        ? product.customer.toLowerCase().includes(filters.search.toLowerCase()) ||
          product.category?.toLowerCase().includes(filters.search.toLowerCase()) ||
          product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
          product.orderDate.includes(filters.search)
        : true
    );
  }, [serviceData, filters]);

  // **Paginate the filtered products**
  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice((page - 1) * pageSize, page * pageSize);
  }, [filteredProducts, page]);

  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setPage(1); // Reset to first page on filter change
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
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title="Services"
        breadcrumbs={[
          { label: "Dashboard", href: "#" },
          { label: "Services" },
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
