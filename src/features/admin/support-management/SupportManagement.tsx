"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { Pagination, VendorHeadingTitle } from "@/components";
import { useVendorInventoryQuery } from "@/services/apis/clients/community-client/query-hooks/useVendorInventoryQuery";
// import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import { SelectVendorIcon } from "@/features/icons";

export function AdminSupportManagement() {
  // const route = useRouter();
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

  //navigate page
  // const handleNavigate = () => {
  //   route.push("/admin/add-inventory");
  // };
  const hasNoData = !serviceData;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] ">
      {/* heading title and buttons */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Support Management"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Support Management" },
          ]}
        />{" "}
        <div className="flex flex-wrap gap-2">
          <div className="relative w-60">
            {/* Left Icon */}
            <div className="absolute inset-y-0 left-0 flex items-center justify-center pl-3 pointer-events-none">
              <div className="w-[4rem] h-[4rem] bg-purple-100 rounded flex items-center justify-center">
                <SelectVendorIcon customSize="w-10 h-10" />
              </div>
            </div>

            {/* Select Dropdown */}
            <div>
              <select className="w-full pl-12 pr-8 py-3 text-sm text-gray-700 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none bg-white">
                <option>Select Vendor</option>
                <option>Vendor A</option>
                <option>Vendor B</option>
              </select>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {/* <Button
            customeclass=""
            variant="purple"
            title="Add Inventory"
            onClick={handleNavigate}
          /> */}
        </div>
      </div>
      {/* inventory table */}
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
    </div>
  );
}
