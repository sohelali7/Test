"use client";

import { useMemo, useState } from "react";
import {
  Dropdown,
  Table,
  VendorHeadingTitle,
  PaginationControls,
} from "@/components";
// import { IoEyeOutline } from "react-icons/io5";
import { FiEdit } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { useAdminGetAllServicesQuery, useGetVendorListQuery } from "@/services";
import Image from "next/image";
import * as XLSX from "xlsx";
import { Filters } from "./components";
import { SelectVendorIcon } from "@/features/icons";

// Component: Displays recent orders in a table format
export const AdminServices = () => {
  const router = useRouter();
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    Id: "",
    Services: "",
    Category: "",
    "Sub Services": "",
    Duration: "",
    Status: "",
  });
  const [selectedVendor, setSelectedVendor] = useState("");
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

      const matchesVendor = selectedVendor
        ? service?.vendorId === selectedVendor
        : true;

      return matchesSearch && matchesStatus && matchesVendor;
    });
  }, [serviceData, filters, selectedVendor]);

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
    const transformedData = filteredServices.map((item, index) => {
      const subservices = item?.subservices || [];
      const firstSub = subservices[0] || {};
      const firstPackage = firstSub?.packages?.[0] || {};

      return {
        "Sr. No": index + 1,
        Id: item?.addServiceId || "",
        "Service Name": firstSub?.name || "",
        Category: item?.serviceName || "",
        "Sub Services Count": subservices.length || 0,
        Duration: firstPackage?.duration || "",
        Status: item?.status || "",
        "Cost (AED)": firstPackage?.price || "",
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(transformedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Services Management");
    XLSX.writeFile(workbook, "ServicesManagement.xlsx");
  };

  const handleEditFormNavigate = (id: string) => {
    router.push(`/admin/services/${id}`);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "i'd": "addServiceId",
    Services: "subservices",
    Category: "serviceName",
    Status: "status",
  };

  const customSortHandlers: Record<
    string,
    (
      a: (typeof paginatedProducts)[number],
      b: (typeof paginatedProducts)[number]
    ) => number
  > = {
    Services: (a, b) =>
      (a.subservices[0]?.name || "").localeCompare(
        b.subservices[0]?.name || ""
      ),
    "Sub Services": (a, b) =>
      (a.subservices?.length || 0) - (b.subservices?.length || 0),
    Duration: (a, b) =>
      Number(a.subservices[0]?.packages?.[0]?.duration || 0) -
      Number(b.subservices[0]?.packages?.[0]?.duration || 0),
    Cost: (a, b) =>
      Number(a.subservices[0]?.packages?.[0]?.price || 0) -
      Number(b.subservices[0]?.packages?.[0]?.price || 0),
  };
  const vendorOptions = vendorList.map((vendor) => vendor.fullName);
  
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] h-full ">
      {/* heading title and buttons */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Services"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Services" },
          ]}
        />
        {/* <div className="flex flex-wrap gap-2"> */}
        <div className="w-full md:w-[15rem] 2xl:w-[18vw]">
          {/* const vendorOptions = vendorList.map((vendor) => vendor.name); // string[] */}

          <Dropdown
            options={vendorOptions}
            selected={
              vendorList.find((v) => v.id === selectedVendor)?.fullName || ""
            }
            placeholder="Select Vendor"
            onSelect={(fullName) => {
              const matchedVendor = vendorList.find(
                (v) => v.fullName === fullName
              );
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
      </div>
      {/* </div> */}

      {/* service table */}
      <div className="bg-white rounded-lg shadow-md p-5 2xl:p-8 mt-5">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
        />

        <Table
          columnKeyMap={columnKeyMap}
          customSortHandlers={customSortHandlers}
          variant="short"
          headerStyles={{
            "i'd": "min-w-[8rem] 2xl:min-w-[10vw]",
            Services: "min-w-[20rem] 2xl:min-w-[30vw]",
            Category: "min-w-[15rem] 2xl:min-w-[15vw]",
            "Sub Services": "min-w-[10rem] 2xl:min-w-[12vw]",
            Duration: "min-w-[10rem] 2xl:min-w-[12vw]",
            Status: "min-w-[15rem] 2xl:min-w-[10vw]",
            Cost: "min-w-[10rem] 2xl:min-w-[10vw]",
            Action: "min-w-[8rem] 2xl:min-w-[8vw]",
          }}
          headers={[
            "i'd",
            "Services",
            "Category",
            "Sub Services",
            "Duration",
            "Status",
            "Cost",
            "Action",
          ]}
          sortable={[
            "i'd",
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
              case "i'd":
                return item.addServiceId;
              case "Services":
                return (
                  <div className="flex flex-col">
                    <div className="flex items-center space-x-4 2xl:space-x-8">
                      <Image
                        src={item?.subservices[0]?.image}
                        alt={item?.subservices[0]?.name}
                        width={200}
                        height={150}
                        className="w-16 h-16 2xl:w-[10vw] 2xl:h-[8vw] rounded object-contain"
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
                    {/* <IoEyeOutline
                      className="cursor-pointer text-gray-500 
                     w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                    /> */}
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

        <PaginationControls
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
};
