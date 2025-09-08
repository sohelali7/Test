"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { VendorHeadingTitle } from "@/components";
import { useVendorInventoryQuery } from "@/services/apis/clients/community-client/query-hooks/useVendorInventoryQuery";
import { useRouter } from "next/navigation";
import { ToastContainer } from "react-toastify";
import * as XLSX from "xlsx";
import { PaginationControls } from "@/components/pagination/Pagination";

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
          product.category.name?.toLowerCase().includes(searchTerm) ||
          product.supplier?.toLowerCase().includes(searchTerm) ||
          (product.stockQuantity?.toString() || "")
            ?.toLowerCase()
            .includes(searchTerm) ||
          product.supplier?.toLowerCase().includes(searchTerm)
        : true;

      const matchesStatus = filters.status
        ? product.status?.toLowerCase() === filters.status.toLowerCase()
        : true;

      return matchesSearch && matchesStatus;
    });
  }, [serviceData, filters]);

  // PaginationControls logic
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
    const transformedData = filteredProducts.map((item, index) => ({
      "Sr. No": index + 1,
      "Product ID": item.id || "",
      "Product Name": item.productName || "",
      Category: item.category?.name || "",
      Quantity: item.stockQuantity || 0,
      "Unit Price (AED)": (+item.unitPrice || 0).toFixed(2),
      "Total Value (AED)": (+item.totalValue || 0).toFixed(2),
      Supplier:
        typeof item.supplier === "object"
          ? item.supplier || "-"
          : item.supplier || "-",
      Status:
        item.status === "IN_STOCK"
          ? "In Stock"
          : item.status === "OUT_OF_STOCK"
          ? "Out of Stock"
          : item.status || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(transformedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "InventoryManagement");
    XLSX.writeFile(workbook, "InventoryManagement.xlsx");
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

        {/* Reusable PaginationControls Component */}
        <PaginationControls
          page={page}
          setPage={setPage}
          totalPages={totalPages}
          hasData={filteredProducts.length > 0}
        />
      </div>
      <ToastContainer />
    </div>
  );
}
