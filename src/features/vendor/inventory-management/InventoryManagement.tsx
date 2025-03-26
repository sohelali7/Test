"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { Pagination, VendorHeadingTitle } from "@/components";
import { useVendorInventoryQuery } from "@/services/apis/clients/community-client/query-hooks/useVendorInventoryQuery";
import { useRouter } from "next/navigation";

export function InventoryManagement() {
  const route = useRouter();
  const { isError, isLoading, data, VendorInventoryRefetch } =
    useVendorInventoryQuery();

  // Ensure data is always an array
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const serviceData = data ?? [];
   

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
    return serviceData?.filter((product) =>
      filters.search
        ? product.productName  
            .toLowerCase()
            .includes(filters.search.toLowerCase()) ||
          product?.categoryId
            ?.toLowerCase()
            .includes(filters.search.toLowerCase()) ||
          product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
          product.supplier.includes(filters.search)
        : true
    );
  }, [serviceData, filters]);

  // Pagination logic
  const paginatedProducts = useMemo(() => {
    return filteredProducts?.slice((page - 1) * pageSize, page * pageSize);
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

  const handleNavigate = () => {
    route.push("/vendor/add-inventory");
  };
  const hasNoData = serviceData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
 
  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }
  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title="Inventory Management"
        breadcrumbs={[
          { label: "Inventory Management", href: "/vendors" },
          { label: "Inventory Management" },
        ]}
        showButton={true}
        buttonTitle="Add Inventory"
        onClick={handleNavigate}
      />

      <div className="bg-white rounded-lg shadow-md p-5">
        {/* Reusable Filters Component */}
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
        />

        {/* Table Component */}
        <TableComponent
          paginatedProducts={paginatedProducts}
          VendorInventoryRefetch={VendorInventoryRefetch}
        />

        {/* Reusable Pagination Component */}
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
