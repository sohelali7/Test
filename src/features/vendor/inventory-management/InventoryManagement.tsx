"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { Pagination, VendorHeadingTitle } from "@/components";
import { useVendorInventoryQuery } from "@/services/apis/clients/community-client/query-hooks/useVendorInventoryQuery";
import { useRouter } from "next/navigation";
import { ToastContainer } from "react-toastify";
import * as XLSX from "xlsx";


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
    if (!serviceData) return [];

    return serviceData.filter((product) => {
      const searchTerm = filters.search?.toLowerCase() || "";

      const matchesSearch = searchTerm
        ? product.productName?.toLowerCase().includes(searchTerm) ||
          product.id?.toLowerCase().includes(searchTerm) ||
          product.supplier?.toLowerCase().includes(searchTerm)
        : true;

      const matchesStatus = filters.status
        ? product.status?.toLowerCase() === filters.status.toLowerCase()
        : true;

      return matchesSearch && matchesStatus;
    });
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
    XLSX.writeFile(workbook, "inventory.xlsx");
  };

  const handleNavigate = () => {
    route.push("/vendor/add-inventory");
  };

  const shouldRenderFallback = isLoading || isError;

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] ">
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
          filterStatus={filterStatus}
        />

        {/* Table Component */}
        <TableComponent
          paginatedProducts={paginatedProducts}
          VendorInventoryRefetch={VendorInventoryRefetch}
          shouldRenderFallback={shouldRenderFallback}
        />

        {/* Reusable Pagination Component */}
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
      <ToastContainer />
    </div>
  );
}
