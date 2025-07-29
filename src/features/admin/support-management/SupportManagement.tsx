"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { Dropdown, PaginationControls, VendorHeadingTitle } from "@/components";

// import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import { SelectVendorIcon } from "@/features/icons";
import { useAdminGetSupportListQuery, useGetVendorListQuery } from "@/services";

export function AdminSupportManagement() {
  // const route = useRouter();
  const { isError, isLoading, data, supportRefetch } =
    useAdminGetSupportListQuery();

  // Ensure data is always an array
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const serviceData = data ?? [];
  const [selectedVendor, setSelectedVendor] = useState<string>("");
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

    const {
      isError: isServiceError,
      isLoading: isServiceLoading,
      data: vendorList = [],
    } = useGetVendorListQuery();
     const hasServiceNoData = !vendorList;
     const shouldServiceRenderFallback =
       isServiceError || isServiceLoading || hasServiceNoData;
     console.log(shouldServiceRenderFallback);

  // Filtering logic
  const filteredProducts = useMemo(() => {
    if (!serviceData) return [];

    return serviceData.filter((product) => {
      const searchTerm = filters.search?.toLowerCase() || "";

      const matchesSearch = searchTerm
        ? product.fullName?.toLowerCase().includes(searchTerm) ||
          product.id?.toLowerCase().includes(searchTerm) ||
          product.email?.toLowerCase().includes(searchTerm)
        : true;

  //     const matchesStatus = filters.status
  //       ? product.status?.toLowerCase() === filters.status.toLowerCase()
  //       : true;

  //     return matchesSearch && matchesStatus;
  //   });
  // }, [serviceData, filters]);
  
      const matchesStatus = filters.status
        ? product.status?.toLowerCase() === filters.status
        : true;

      const matchesVendor = selectedVendor
        ? product?.vendorId === selectedVendor
        : true;

      return matchesSearch && matchesStatus && matchesVendor;
    });
  }, [serviceData, filters, selectedVendor]);

  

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
      "user ID": item.id || "",
      "full Name": item.fullName || "",
      email: item.email || "",
      mobile: item.mobile || 0,
      subject: item.subject,
      message: item.message,
      // "user Type":
      //   typeof item.userType === "object"
      //     ? item.supplier || "-"
      //     : item.supplier || "-",
      // Status:
      //   item.status === "IN_STOCK"
      //     ? "In Stock"
      //     : item.status === "OUT_OF_STOCK"
      //     ? "Out of Stock"
      //     : item.status || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(transformedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "SupportManagement");
    XLSX.writeFile(workbook, "SupportManagement.xlsx");
  };

  //navigate page
  // const handleNavigate = () => {
  //   route.push("/admin/add-inventory");
  // };
  const hasNoData = !serviceData;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const {
    isError: isVendorListError,
    isLoading: isVendorListLoading,
    data: vendorListData,
  } = useGetVendorListQuery();

  const isVendorListEmpty = !vendorListData;

  const shouldShowVendorListFallback =
    isVendorListLoading || isVendorListError || isVendorListEmpty;
    console.log(shouldShowVendorListFallback);
  
  const vendorOptions = vendorList.map((vendor) => vendor.name);
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] ">
      {/* heading title and buttons */}
      <div className="flex flex-col md:flex-row justify-between  items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Support Management"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Support Management" },
          ]}
        />
        {shouldShowVendorListFallback ? (
          <div className="text-[1rem] 2xl:text-[1vw] text-gray-500">
            {isVendorListLoading
              ? "Loading vendors..."
              : isVendorListError
              ? "Failed to load vendors"
              : "No vendors available"}
          </div>
        ) : (
          <div className="w-full md:w-[15rem] 2xl:w-[18vw]">
              <Dropdown
                         options={vendorOptions}
                         selected={
                           vendorList.find((v) => v.id === selectedVendor)?.name || ""
                         }
                         placeholder="Select Vendor"
                         onSelect={(name) => {
                           const matchedVendor = vendorList.find((v) => v.name === name);
                           if (matchedVendor) {
                             setSelectedVendor(matchedVendor.id); // stores vendorId
                           }
                         }}
                         leftIcon={
                           <div className="2xl:p-[0.3vw] p-1 w-6 h-6 2xl:w-[2vw] 2xl:h-[2vw] bg-purple-200 rounded">
                             <SelectVendorIcon customSize="w-8 h-8 2xl:w-[3vw] 2xl:h-[3vw]" />
                           </div>
                         }
                         className="w-[20%] 2xl:w-[18vw]"
                       />
          </div>
        )}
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
          supportRefetch={supportRefetch}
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
