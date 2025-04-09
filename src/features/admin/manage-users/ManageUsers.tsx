"use client";
import { useMemo, useState } from "react";
import {  CustomerTable, Pagination, VendorTable } from "./components";
import { Button, TableFilterButton, VendorHeadingTitle } from "@/components";
import { useRouter } from "next/navigation";
import { useVendorInventoryQuery } from "@/services";

export const ManageUsers = () => {
  const route = useRouter();

  // Toggle switch state
  const [selectedOption, setSelectedOption] = useState("Customer");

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

  //navigate to add page
  const handleNavigate = () => {
      route.push("/admin/add-user");
  };

  const hasNoData = serviceData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw] ">
      {/* heading title and buttons */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Manage User"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Manage User" },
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
            title="Add User"
            onClick={handleNavigate}
          />
        </div>
      </div>
      {/* //users table */}
      <div className="bg-white rounded-lg shadow-md p-5">
{/* Table Filters (Search, Export, etc.) */}
      <TableFilterButton
        filters={filters}
        handleFilterChange={handleFilterChange}
        handleExport={handleExport}
        showSwitch={true}
        switchOptions={["Customer", "Vendor"]}
        selectedSwitch={selectedOption}
        onSwitchChange={(val) => setSelectedOption(val)}
      />

{/* Conditionally render table based on switch */}
{selectedOption === "Customer" ? (
  <CustomerTable
    paginatedProducts={paginatedProducts}
    VendorInventoryRefetch={VendorInventoryRefetch}
  />
) : (
  <VendorTable
    paginatedProducts={paginatedProducts}
    VendorInventoryRefetch={VendorInventoryRefetch}
  />
)}

        {/* Reusable Pagination Component */}
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
};
