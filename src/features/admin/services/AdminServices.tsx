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

// Component: Displays recent orders in a table format
export const AdminServices = () => {
  const route = useRouter();
  const [filters, setFilters] = useState({ search: "",status:"" });
  const [selectedVendor, setSelectedVendor] = useState(""); // ✅ FIXED: Moved outside
  const { isError, isLoading, data } = useAdminGetAllServicesQuery();
  const serviceData = data ?? [];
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
    if (!serviceData) return [];

    return serviceData.filter((service) => {
      const searchTerm = filters.search?.toLowerCase() || "";

      const matchesSearch = searchTerm
        ? service?.addServiceId
            ?.toLowerCase()
            .includes(filters.search.toLowerCase())
        : true;

      const matchesStatus = filters.status
        ? service.status?.toLowerCase() === filters.status.toLowerCase()
        : true;

      return matchesSearch && matchesStatus;
    });
  }, [filters, serviceData]);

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
    const dataStr = JSON.stringify(filteredServices, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "products.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleNavigate = () => {
    route.push("/admin/add-product");
  };

 

  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw] ">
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
            Services: "min-w-[15rem] 2xl:min-w-[15vw]",
            Category: "min-w-[15rem] 2xl:min-w-[15vw]",
            Duration: "min-w-[10rem] 2xl:min-w-[15vw]",
            Status: "min-w-[15rem] 2xl:min-w-[15vw]",
            Cost: "min-w-[10rem] 2xl:min-w-[10vw]",
            Action: "min-w-[8rem] 2xl:min-w-[8vw]",
          }}
          headers={[
            "Id",
            "Services",
            "Category",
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
                      <span className="font-semibold">
                        {item?.subservices[0]?.name}
                      </span>
                    </div>
                  </div>
                );
              case "Category":
                return item?.serviceName;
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
                return `$${item?.subservices[0]?.packages[0]?.price}`;
              case "Action":
                return (
                  <div className="flex justify-around items-center">
                    <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    <FiEdit
                      onClick={handleNavigate}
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
