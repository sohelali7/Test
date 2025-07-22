"use client";
import { useState } from "react";
import { CustomerTable, VendorTable } from "./components";
import {
  Button,
  PaginationControls,
  TableFilterButton,
  VendorHeadingTitle,
} from "@/components";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import { useAdminCustomerListQuery, useAdminVendorListQuery, useGetVendorListQuery } from "@/services";

import { formatDate } from "@/services/apis/helpers";
import { ChevronDownIcon } from "lucide-react";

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
        "Full Name": item?.name || "",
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
        <div className="flex flex-wrap justify-center gap-2">
          <div className="relative w-48 2xl:w-[12vw]">
            {isLoading ? (
              <div className="text-[1rem] 2xl:text-[1vw] text-gray-500">
                Loading vendors...
              </div>
            ) : isError ? (
              <div className="text-[1rem] 2xl:text-[1vw] text-red-500">
                Failed to load vendors
              </div>
            ) : (
              // <div className="relative sm:w-[20rem] w-[17rem]">
              //   <Dropdown
              //     placeholder="Select Vendor"
              //     options={vendorList?.map((vendor) => ({
              //       label: vendor?.name,
              //       value: vendor?.id,
              //     }))}
              //     selected={selectedVendor}
              //     setSelected={(val) => setSelectedVendor(val)}
              //     customClass="w-full 2xl:w-[12vw]"
              //   />
              // </div>
              <select
                className="appearance-none w-full border border-gray-300 
    rounded px-2 2xl:px-[1vw] 2xl:py-[1vw] py-2 text-[1rem] 2xl:text-[1vw] text-black"
              >
                <option className="text-[1rem] 2xl:text-[0.8vw]" value="">
                  Select Vendor
                </option>
                {vendorList?.map((vendor) => (
                  <option
                    key={vendor.id}
                    value={vendor.id}
                    className="text-[1rem] 2xl:text-[0.8vw]"
                  >
                    {vendor?.name}
                  </option>
                ))}
              </select>
            )}
            <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none w-5 h-5 2xl:w-[1.2vw] 2xl:h-[1.2vw]" />
          </div>

          <Button
            customeclass="2xl:h-[3.6vw]"
            variant="purple"
            title={selectedOption === "Customer" ? "Add User" : "Add Vendor"}
            onClick={handleNavigate}
          />
        </div>
      </div>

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
