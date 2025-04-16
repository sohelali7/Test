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
import { useVendorServiceListQuery } from "@/services";

// Component: Displays recent orders in a table format
export const AdminServices = () => {
  const route = useRouter();
  // State for filtering table data
  const [filters, setFilters] = useState({ search: "" });
  const { isError, isLoading, data } = useVendorServiceListQuery();
  const serviceData = data ?? [];
  const hasNoData = !serviceData;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // State for pagination
  const [page, setPage] = useState(1);
  const pageSize = 5; // Number of items per page

  // Filtering data based on search input
  const filteredServices = useMemo(
    () =>
      serviceData.filter((service) =>
        filters.search
          ? service?.serviceName
              .toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            service?.subservices[0]?.name
              ?.toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            service?.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
            service?.packages[0]?.price.includes(filters.search)
          : true
      ),
    [filters]
  );

  // Paginating the filtered data
  const paginatedProducts = useMemo(
    () => filteredServices.slice((page - 1) * pageSize, page * pageSize),
    [filteredServices, page]
  );

  // Calculate total pages for pagination
  const totalPages = Math.ceil(filteredServices.length / pageSize);

  // Function: Handles filter input changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Function: Exports filtered data as JSON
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

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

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
        />{" "}
        <div className="flex flex-wrap gap-2">
          <div className="relative sm:w-[20rem] w-[17rem]">
            <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option>Select Vendor</option>
              <option>Vendor A</option>
              <option>Vendor B</option>
            </select>
          </div>
        </div>
      </div>
      {/* //service table */}
      <div className="bg-white rounded-lg shadow-md p-5 mt-5">
        {/* Table Filters (Search, Export, etc.) */}
        <TableFilterButton
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
        />

        {/* Table Component */}
        <Table
          headerStyles={{
            Id: "min-w-[8rem] 2xl:min-w-[8vw]",
            Seller: "min-w-[15rem] 2xl:min-w-[15vw]",
            Services: "min-w-[15rem] 2xl:min-w-[15vw]",
            Category: "min-w-[15rem] 2xl:min-w-[15vw]",
            "Sub Services": "min-w-[10rem] 2xl:min-w-[10vw]",
            Duration: "min-w-[10rem] 2xl:min-w-[15vw]",
            Status: "min-w-[15rem] 2xl:min-w-[15vw]",
            Cost: "min-w-[10rem] 2xl:min-w-[10vw]",
            Action: "min-w-[8rem] 2xl:min-w-[8vw]",
          }}
          headers={[
            "Id",
            "Seller",
            "Services",
            "Category",
            "Sub Services",
            "Duration",
            "Status",
            "Cost",
            "Action",
          ]}
          data={paginatedProducts}
          // Rendering table cells dynamically based on column header
          renderCell={(item, header) => {
            switch (header) {
              case "ID":
                return item.id;
              case "Seller":
                return item?.serviceName;
              case "Service":
                return item?.serviceName;
              case "Sub Services":
                return item?.subservices[0]?.name;
              case "Duration":
                return item?.packages[0]?.duration;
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
                return `$${item?.packages[0]?.price}`;
              case "Action":
                return (
                  <div className="flex justify-around items-center">
                    {/* View Order Button */}
                    <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    {/* Edit Order Button */}
                    <FiEdit
                      onChange={handleNavigate}
                      className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                    />
                  </div>
                );
              default:
                return null;
            }
          }}
        />

        {/* Pagination Component */}
        <VendorTablePagination
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
};
