"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";

import {
  Button,
  Dropdown,
  PaginationControls,
  VendorHeadingTitle,
} from "@/components";
import { SelectVendorIcon } from "@/features/icons";
import {
  useAdminCustomerListQuery,
  useAdminVendorListQuery,
  useGetVendorListQuery,
} from "@/services";
import { formatDate } from "@/services/apis/helpers";

import { CustomerTable, Filters, VendorTable } from "./components";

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
    name: "",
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
  const [selectedVendor, setSelectedVendor] = useState<string>("");
  const customerData = customerListData || [];
  const vendorData = vendorListData || [];

  const dataToFilter =
    selectedOption === "Customer" ? customerData : vendorData;

  const finalFilteredProducts = dataToFilter.filter((product) => {
    const matchesSearch = filters.search
      ? product.fullName
          ?.toLowerCase()
          .includes(filters.search.toLowerCase()) ||
        product.userId?.toLowerCase().includes(filters.search.toLowerCase()) ||
        product?.email?.toLowerCase().includes(filters.search.toLowerCase()) ||
        (selectedOption === "Vendor" &&
          product.userId
            ?.toLowerCase()
            .includes(filters.search.toLowerCase())) ||
        product.email?.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.storeName?.toLowerCase().includes(filters.search.toLowerCase())
      : true;

    const matchesStatus = filters.status
      ? product.status?.toLowerCase() === filters.status.toLowerCase()
      : true;

    return matchesSearch && matchesStatus;
  });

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

  const filterStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  };

  const handleExport = () => {
    if (selectedOption === "Vendor") {
      const transformedData = finalFilteredProducts.map((item, index) => ({
        "Sr. No": index + 1,
        ID: item?.userId || "",
        // "Full Name": item?.fullName || "",
        "Store Name": item?.storeName || "",
        Email: item?.email || "",
        Mobile: item?.phoneNumber || "",
        Created: formatDate(item?.created_at) || "",
        Status: item?.status || "",
      }));

      const worksheet = XLSX.utils.json_to_sheet(transformedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Vendor Management");
      XLSX.writeFile(workbook, "VendorManagement.xlsx");
    } else if (selectedOption === "Customer") {
      const transformedData = finalFilteredProducts.map((item, index) => ({
        "Sr. No": index + 1,
        ID: item?.userId || "",
        "Full Name": item?.fullName || "",
        Email: item?.email || "",
        Mobile: item?.phoneNumber || "",
        Created: formatDate(item?.created_at) || "",
        Status: item?.status || "",
      }));

      const worksheet = XLSX.utils.json_to_sheet(transformedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Customer Management");
      XLSX.writeFile(workbook, "CustomerManagement.xlsx");
    }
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

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] h-full">
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Manage User"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Manage User" },
          ]}
        />
        <div className="flex flex-wrap justify-center items-center gap-2 2xl:gap-[1vw] max-w-full">
          {selectedOption === "Customer" && (
            <div className="relative w-[13rem] 2xl:w-[12vw]">
              {isLoading ? (
                <div className="text-[1rem] 2xl:text-[1vw] text-gray-500">
                  Loading vendors...
                </div>
              ) : isError ? (
                <div className="text-[1rem] 2xl:text-[1vw] text-red-500">
                  Failed to load vendors
                </div>
              ) : (
                <Dropdown
                  options={vendorList?.map((vendor) => vendor.name) || []}
                  placeholder="Select Vendor"
                  selected={selectedVendor}
                  onSelect={(value) => setSelectedVendor(value)}
                  leftIcon={
                    <div className="2xl:p-[0.3vw] p-1 w-6 h-6 2xl:w-[2vw] 2xl:h-[2vw] bg-purple-200 rounded">
                      <SelectVendorIcon customSize="w-8 h-8 2xl:w-[3vw] 2xl:h-[3vw]" />
                    </div>
                  }
                  className="w-[20rem] 2xl:w-[12vw]"
                />
              )}
            </div>
          )}

          <div className="2xl:w-[9vw] flex justify-center">
            <Button
              customeclass="2xl:h-[3vw] h-[2.8rem] w-full"
              variant="purple"
              title={selectedOption === "Customer" ? "Add User" : "Add Vendor"}
              onClick={handleNavigate}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-5">
        <Filters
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
            shouldRenderFallback={shouldRenderFallback}
          />
        ) : (
          <VendorTable
            paginatedProducts={paginatedProducts}
            AdminVendorListRefetch={AdminVendorListRefetch}
            shouldRenderFallback={shouldRenderFallback}
          />
        )}

        <PaginationControls
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
};
