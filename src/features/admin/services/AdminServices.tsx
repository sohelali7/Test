"use client"; // Enables client-side rendering in Next.js

import { useMemo, useState } from "react"; // Importing hooks for state management and memoization
import {
  Table,
  TableFilterButton,
  VendorHeadingTitle,
  VendorTablePagination,
} from "@/components"; // Importing custom table components
import { IoEyeOutline } from "react-icons/io5"; 
import { FiEdit } from "react-icons/fi"; // Importing the "edit" icon
import { useRouter } from "next/navigation";

//services constant data
const servicesData = [
  {
    id: "ID020120",
    service: "Regular House Cleaning",
    category: "Residential Cleaning",
    subServices: 2,
    duration: "2 Hours",
    status: "Active",
    cost: "50.00",
    created_at: "01/17/2025",
  },
  {
    id: "ID02712",
    service: "Deep Cleaning",
    category: "Residential Cleaning",
    subServices: 1,
    duration: "4 Hours",
    status: "Active",
    cost: "50.00",
    created_at: "01/16/2025",
  },
  {
    id: "ID02512",
    service: "Move-In/Move-Out Cleaning",
    category: "Residential Cleaning",
    subServices: 6,
    duration: "4 Hours",
    status: "In Active",
    cost: "50.00",
    created_at: "01/15/2025",
  },
  {
    id: "ID02112",
    service: "Post-Construction Cleaning",
    category: "Commercial Service",
    subServices: 4,
    duration: "2 Hours",
    status: "Active",
    cost: "50.00",
    created_at: "01/14/2025",
  },
  {
    id: "ID02212",
    service: "Airbnb & Vacation Rental Cleaning",
    category: "Commercial Service",
    subServices: 3,
    duration: "2 Hours",
    status: "Active",
    cost: "50.00",
    created_at: "01/13/2025",
  },
];

// Component: Displays recent orders in a table format
export const AdminServices = () => {
  const route = useRouter();
  // State for filtering table data
  const [filters, setFilters] = useState({ search: "" });

  // State for pagination
  const [page, setPage] = useState(1);
  const pageSize = 5; // Number of items per page

  // Filtering data based on search input
  const filteredServices = useMemo(
    () =>
      servicesData.filter((service) =>
        filters.search
          ? service?.service
              .toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            service.category
              ?.toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            service.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
            service.created_at.includes(filters.search)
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
              case "Id":
                return item.id;
              case "Services":
                return item?.service;
              case "Category":
                return item.category;
              case "Sub Services":
                return item.subServices;
              case "Duration":
                return item.duration;
              case "Status":
                return (
                  <span
                    className={
                      item.status === "Active"
                        ? "text-green-500"
                        : item.status === "In Active"
                        ? "text-red-500"
                        : "text-yellow-500"
                    }
                  >
                    {item.status}
                  </span>
                );
              case "Cost":
                return `$${item.cost}`;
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
