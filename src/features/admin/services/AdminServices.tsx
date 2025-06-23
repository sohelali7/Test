"use client";

import { useMemo, useState } from "react";
import {
  Table,
  TableFilterButton,
  VendorHeadingTitle,
  VendorTablePagination,
} from "@/components";
import { IoEyeOutline } from "react-icons/io5";
import { FiEdit } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { useAdminGetAllServicesQuery, useGetVendorListQuery } from "@/services";
import Image from "next/image";
import * as XLSX from "xlsx";

// Component: Displays recent orders in a table format
export const AdminServices = () => {
  const router = useRouter();
  const [filters, setFilters] = useState({ search: "", status: "", name: "" });
  const [selectedVendor, setSelectedVendor] = useState(""); // FIXED: Moved outside
  const { isError, isLoading, data } = useAdminGetAllServicesQuery();
  const serviceData = useMemo(() => data ?? [], [data]);
  const hasNoData = !serviceData;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);
  const {
    isError: isServiceError,
    isLoading: isServiceLoading,
    data: vendorList = [],
  } = useGetVendorListQuery();

  const hasServiceNoData = !vendorList;
  const shouldServiceRenderFallback =
    isServiceError || isServiceLoading || hasServiceNoData;
  console.log(shouldServiceRenderFallback);

  const [page, setPage] = useState(1);
  const pageSize = 5;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedVendor(e.target.value);
  };

  const filterStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  };

  const filteredServices = useMemo(() => {
    const searchTerm = filters.search?.toLowerCase() || "";
    const statusFilter = filters.status?.toLowerCase() || "";

    return serviceData.filter((service) => {
      const matchesSearch = searchTerm
        ? service?.addServiceId?.toLowerCase().includes(searchTerm) ||
          service?.serviceName?.toLowerCase().includes(searchTerm) ||
          service?.subservices[0]?.name.toLowerCase().includes(searchTerm)
        : true;

      const matchesStatus = statusFilter
        ? service?.status?.toLowerCase() === statusFilter
        : true;

      return matchesSearch && matchesStatus;
    });
  }, [serviceData, filters]);

  const paginatedProducts = useMemo(
    () => filteredServices.slice((page - 1) * pageSize, page * pageSize),
    [filteredServices, page]
  );

  const totalPages = Math.ceil(filteredServices.length / pageSize);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredServices);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Services");
    XLSX.writeFile(workbook, "Services.xlsx");
  };

  const handleEditFormNavigate = (id: string) => {
    router.push(`/admin/services/${id}`);
  };
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] ">
      {/* heading title and buttons */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Services"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Services" },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          <div className="relative sm:w-[20rem] w-[17rem]">
            <select
              value={selectedVendor}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Select Vendor</option>
              {vendorList.map((vendor) => (
                <option key={vendor.id} value={vendor.name}>
                  {vendor.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* service table */}
      <div className="bg-white rounded-lg shadow-md p-5 mt-5">
        <TableFilterButton
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
        />

        <Table
          headerStyles={{
            Id: "min-w-[8rem] 2xl:min-w-[8vw]",
            Services: "min-w-[20rem] 2xl:min-w-[20vw]",
            Category: "min-w-[15rem] 2xl:min-w-[15vw]",
            "Sub Services": "min-w-[10rem] 2xl:min-w-[10vw]",
            Duration: "min-w-[10rem] 2xl:min-w-[15vw]",
            Status: "min-w-[15rem] 2xl:min-w-[15vw]",
            Cost: "min-w-[10rem] 2xl:min-w-[10vw]",
            Action: "min-w-[8rem] 2xl:min-w-[8vw]",
          }}
          headers={[
            "Id",
            "Services",
            "Category",
            "Sub Services",
            "Duration",
            "Status",
            "Cost",
            "Action",
          ]}
          data={paginatedProducts}
          renderCell={(item, header) => {
            switch (header) {
              case "Id":
                return item.addServiceId;
              case "Services":
                return (
                  <div className="flex flex-col">
                    <div className="flex items-center space-x-2">
                      <Image
                        src={item?.subservices[0]?.image}
                        alt={item?.subservices[0]?.name}
                        className="w-12 h-12 rounded"
                        width={300}
                        height={300}
                      />
                      <span>{item?.subservices[0]?.name}</span>
                    </div>
                  </div>
                );
              case "Category":
                return item?.serviceName;
              case "Sub Services":
                return item?.subservices.length;
              case "Duration":
                return item?.subservices[0]?.packages[0]?.duration;
              case "Status":
                return (
                  <span
                    className={
                      item?.status === "Active"
                        ? "text-green-500"
                        : item?.status === "Inactive"
                        ? "text-red-500"
                        : "text-yellow-500"
                    }
                  >
                    {item?.status}
                  </span>
                );
              case "Cost":
                return `AED${item?.subservices[0]?.packages[0]?.price}`;
              case "Action":
                return (
                  <div className="flex justify-around items-center">
                    <IoEyeOutline
                      className="cursor-pointer text-gray-500 
                     w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                    />
                    <FiEdit
                      onClick={() => handleEditFormNavigate(item.id)}
                      className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                    />
                  </div>
                );
              default:
                return null;
            }
          }}
        />

        <VendorTablePagination
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
};
