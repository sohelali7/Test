"use client";
import {  useState } from "react";
import { CustomerTable, Pagination, VendorTable } from "./components";
import { Button, TableFilterButton, VendorHeadingTitle } from "@/components";
import { useRouter } from "next/navigation";
import { useAdminCustomerListQuery, useAdminVendorListQuery, useGetVendorListQuery } from "@/services";

export const ManageUsers = () => {
  const router = useRouter();

  const [selectedOption, setSelectedOption] = useState("Customer");
  const [filters, setFilters] = useState({
    Orderid: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });
  const [page, setPage] = useState(1);
  // const vendors = ["Vendor A", "Vendor B", "Vendor C"];

  const pageSize = 5;

  const {
    isError: isVendorError,
    isLoading: isVendorLoading,
    data: vendorListData,
    AdminVendorListRefetch,
  } = useAdminVendorListQuery();

  const {
    isError: isCustomerError,
    isLoading: isCustomerLoading,
    data: customerListData,
    AdminCustomerListRefetch,
  } = useAdminCustomerListQuery();

  const {
    isError,
    isLoading,
    data: vendorList,
    //  refetch: vendorListRefetch,
  } = useGetVendorListQuery();

  const customerData = customerListData || [];
  const vendorData = vendorListData || [];

  // Filtering logic
  const dataToFilter =
    selectedOption === "Customer" ? customerData : vendorData;

  const filteredProducts = dataToFilter.filter((product) =>
    filters.search
      ? product.fullName
          ?.toLowerCase()
          .includes(filters.search.toLowerCase()) ||
        product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
        (selectedOption === "Vendor" &&
          product.email?.toLowerCase().includes(filters.search.toLowerCase()))
      : true
  );

  // Pagination logic
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  // Handle filter changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle export
  const handleExport = () => {
    const dataStr = JSON.stringify(filteredProducts, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "users.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Navigation
  const handleNavigate = () => {
    router.push(`/admin/add-user?selected=${selectedOption}`);
  };

  const selectedData =
    selectedOption === "Customer" ? customerData : vendorData;

  const isSelectedLoading =
    selectedOption === "Customer" ? isCustomerLoading : isVendorLoading;

  const isSelectedError =
    selectedOption === "Customer" ? isCustomerError : isVendorError;

  const hasNoData = !selectedData || selectedData.length === 0;
  const shouldRenderFallback =
    isSelectedLoading || isSelectedError || hasNoData;
  console.log(shouldRenderFallback);
  console.log("->>>>>>>>>>>>>>>>>>hello", customerListData);

  // if (shouldRenderFallback) {
  //   return <p className="text-center py-10">Loading or no data available...</p>;
  // }

  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      {/* heading title and buttons */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Manage User"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Manage User" },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          <div className="relative w-48">
            {isLoading ? (
              <div className="text-sm text-gray-500">Loading vendors...</div>
            ) : isError ? (
              <div className="text-sm text-red-500">Failed to load vendors</div>
            ) : (
              <select className="w-full border border-gray-300 rounded px-3 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option value="">Select Vendor</option>
                {vendorList?.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <Button
            customeclass=""
            variant="purple"
            title={selectedOption === "Customer" ? "Add User" : "Add vendor"}
            onClick={handleNavigate}
          />
        </div>
      </div>

      {/* Table and filters */}
      <div className="bg-white rounded-lg shadow-md p-5">
        <TableFilterButton
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          showSwitch={true}
          switchOptions={["Customer", "Vendor"]}
          selectedSwitch={selectedOption}
          onSwitchChange={(val) => setSelectedOption(val)}
        />

        {selectedOption === "Customer" ? (
          <CustomerTable
            paginatedProducts={paginatedProducts}
            AdminCustomerListRefetch={AdminCustomerListRefetch}
          />
        ) : (
          <VendorTable
            paginatedProducts={paginatedProducts}
            AdminVendorListRefetch={AdminVendorListRefetch}
          />
        )}

        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
};
