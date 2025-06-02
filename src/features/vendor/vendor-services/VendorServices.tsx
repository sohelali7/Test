"use client";
import { useMemo, useState } from "react";
import { Filters, Pagination, TableComponent } from "./components";
import { VendorHeadingTitle } from "@/components";
import { useVendorServiceListQuery } from "@/services";
import { useRouter } from "next/navigation";

/**
 * VendorServices Component
 *
 * This component fetches and displays a list of vendor services with filtering,
 * pagination, and export functionality.
 */
export function VendorServices() {
  const route = useRouter();
  // Fetch vendor service list data
  const { isError, isLoading, data, VendorServiceListRefetch } =
    useVendorServiceListQuery();

  // Ensure data is always an array
  const serviceData = useMemo(() => data ?? [], [data]);
  const hasNoData = serviceData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // State for managing filters
  const [filters, setFilters] = useState({
    id: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });

  // State for pagination
  const [page, setPage] = useState(1);
  const pageSize = 5;

  /**
   * Filters the service data based on search criteria.
   *
   * @returns {Array} Filtered service data
   */
  const filteredProducts = useMemo(() => {
    return serviceData.filter((product) =>
      filters.search
        ? product?.serviceName
            .toLowerCase()
            .includes(filters.search.toLowerCase()) ||
          product?.subservices[0]?.name
            ?.toLowerCase()
            .includes(filters.search.toLowerCase()) ||
          product?.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
          product?.subservices[0]?.packages[0]?.price.includes(
            filters.search
          )
        : true
    );
  }, [serviceData, filters]);

  /**
   * Paginates the filtered products.
   *
   * @returns {Array} Paginated service data
   */
  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice((page - 1) * pageSize, page * pageSize);
  }, [filteredProducts, page]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  /**
   * Handles filter input changes.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The filter input event
   */
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setPage(1); // Reset to first page on filter change
  };

  /**
   * Exports the filtered products as a JSON file.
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
    route.push("/vendor/add-services");
  };
  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title="Services"
        breadcrumbs={[{ label: "Dashboard", href: "#" }, { label: "Services" }]}
        showButton={true}
        buttonTitle="Add Services"
        onClick={handleNavigate}
      />
      <div className="bg-white rounded-lg shadow-md p-5">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
        />
        <TableComponent
          paginatedProducts={paginatedProducts}
          VendorServiceListRefetch={VendorServiceListRefetch}
          shouldRenderFallback={shouldRenderFallback}
        />
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
