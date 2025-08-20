"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import {
  Button,
  Dropdown,
  PaginationControls,
  VendorHeadingTitle,
} from "@/components";
import { useVendorInventoryQuery } from "@/services/apis/clients/community-client/query-hooks/useVendorInventoryQuery";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import { useGetVendorListQuery } from "@/services";
import { SelectVendorIcon } from "@/features/icons";
// import { ChevronDownIcon } from "lucide-react";

export function AdminInventoryManagement() {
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
  const [selectedVendor, setSelectedVendor] = useState<string>("");
  const { data: vendorList } = useGetVendorListQuery();
  // Filtering logic
  const filteredProducts = useMemo(() => {
    if (!serviceData) return [];

    return serviceData.filter((product) => {
      const searchTerm = filters.search?.toLowerCase() || "";

      const matchesSearch = searchTerm
        ? product.productName?.toLowerCase().includes(searchTerm) ||
          product.id?.toLowerCase().includes(searchTerm) ||
          product?.category.name?.toLowerCase().includes(searchTerm) ||
          product?.stockQuantity
            ?.toString()
            .toLowerCase()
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
  const handleNavigate = () => {
    route.push("/admin/add-inventory");
  };
  const hasNoData = !serviceData;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] h-full ">
      {/* heading title and buttons */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Inventory Management"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Inventory Management" },
          ]}
        />{" "}
        <div className="flex gap-2 flex-col md:flex-row items-center justify-center w-full">
          <div className="relative w-full md:w-48 2xl:w-[18vw]">
            {/* <select
              className="appearance-none w-full border border-gray-300 rounded px-2 2xl:px-[1vw] 
            2xl:py-[1vw] py-2 text-[1rem] 2xl:text-[1vw] text-black"
            >
              <option value="">Select Vendor</option>
              {vendorList?.map((vendor) => (
                <option key={vendor.id} value={vendor.id} className="">
                  {vendor?.name}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none w-5 h-5 2xl:w-[1.2vw] 2xl:h-[1.2vw]" /> */}

            {shouldRenderFallback ? (
              <div className="text-[1rem] 2xl:text-[1vw] text-gray-500">
                {isLoading
                  ? "Loading vendors..."
                  : isError
                  ? "Failed to load vendors"
                  : "No vendors available"}
              </div>
            ) : (
              <div className="w-full md:w-[12rem] 2xl:w-[18vw]">
              <Dropdown
                options={vendorList?.map((vendor) => vendor.fullName) || []}
                placeholder="Select Vendor"
                selected={selectedVendor}
                onSelect={(value) => setSelectedVendor(value)}
                leftIcon={
                  <div className="2xl:p-[0.3vw] p-1 w-6 h-6 2xl:w-[2vw] 2xl:h-[2vw] bg-purple-200 rounded">
                    <SelectVendorIcon customSize="w-8 h-8 2xl:w-[3vw] 2xl:h-[3vw]" />
                  </div>
                }
                className="w-full md:w-[20rem] 2xl:w-[18vw]"
              />
               </div>
            )}
          </div>
          <div className="flex justify-center md:justify-end items-center w-full">
            <Button
              customeclass="2xl:py-3"
              variant="purple"
              title="Add Inventory"
              onClick={handleNavigate}
            />
          </div>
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

        {/* Reusable PaginationControls Component */}

        <PaginationControls
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}
