"use client";
import { useState } from "react";
import { CustomerTable, Pagination, VendorTable } from "./components";
import { Button, TableFilterButton, VendorHeadingTitle } from "@/components";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import {
  useAdminCustomerListQuery,
  useAdminVendorListQuery,
  useGetVendorListQuery,
} from "@/services";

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
    name:"",
  });
  const [page, setPage] = useState(1);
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

  const { isError, isLoading, data: vendorList } = useGetVendorListQuery();

  const customerData = customerListData || [];
  const vendorData = vendorListData || [];

  const dataToFilter =
    selectedOption === "Customer" ? customerData : vendorData;

  // Filter the data based on search and status both
  const finalFilteredProducts = dataToFilter.filter((product) => {
    const matchesSearch = filters.search
      ? product.fullName
          ?.toLowerCase()
          .includes(filters.search.toLowerCase()) ||
        product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
        (selectedOption === "Vendor" &&
          product.email?.toLowerCase().includes(filters.search.toLowerCase()))
      : true;

    const matchesStatus = filters.status
      ? product.status?.toLowerCase() === filters.status.toLowerCase()
      : true;

    return matchesSearch && matchesStatus;
  });

  // Pagination
  const paginatedProducts = finalFilteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const totalPages = Math.ceil(finalFilteredProducts.length / pageSize);

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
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
    const worksheet = XLSX.utils.json_to_sheet(finalFilteredProducts);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
    XLSX.writeFile(workbook, "users.xlsx");
  };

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
  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      {/* Heading and Button */}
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
                    {vendor?.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <Button
            customeclass=""
            variant="purple"
            title={selectedOption === "Customer" ? "Add User" : "Add Vendor"}
            onClick={handleNavigate}
          />
        </div>
      </div>

      {/* Filters and Table */}
      <div className="bg-white rounded-lg shadow-md p-5">
        <TableFilterButton
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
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
