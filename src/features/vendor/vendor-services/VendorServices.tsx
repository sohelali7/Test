"use client";
import { useMemo, useState } from "react";
import { Filters, TableComponent } from "./components";
import { PaginationControls, VendorHeadingTitle } from "@/components";
import { useVendorServiceListQuery } from "@/services";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";

/**
 * VendorServices Component
 *
 * This component fetches and displays a list of vendor services with filtering,
 * PaginationControls, and export functionality.
 */
export function VendorServices() {
  const route = useRouter();
  // Fetch vendor service list data
  const { isError, isLoading, data, VendorServiceListRefetch } =
    useVendorServiceListQuery();

  // Ensure data is always an array
  const serviceData = useMemo(() => data ?? [], [data]);
  const hasNoData = serviceData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // State for managing filters
  const [filters, setFilters] = useState({
    id: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });

  // State for PaginationControls
  const [page, setPage] = useState(1);
  const pageSize = 5;

  /**
   * Filters the service data based on search criteria.
   *
   * @returns {Array} Filtered service data
   */
  const filteredServices = useMemo(() => {
    const searchTerm = filters.search?.toLowerCase() || "";
    const statusFilter = filters.status?.toLowerCase() || "";

    return serviceData.filter((service) => {
      const matchesSearch = searchTerm
        ? service?.serviceName?.toLowerCase().includes(searchTerm) ||
          service?.subservices[0].name?.toLowerCase().includes(searchTerm)
        : true;

      const matchesStatus = statusFilter
        ? service?.status?.toLowerCase() === statusFilter
        : true;

      return matchesSearch && matchesStatus;
    });
  }, [serviceData, filters]);

  /**
   * Paginates the filtered products.
   *
   * @returns {Array} Paginated service data
   */
  const paginatedProducts = useMemo(() => {
    return filteredServices.slice((page - 1) * pageSize, page * pageSize);
  }, [filteredServices, page]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredServices.length / pageSize);

  /**
   * Handles filter input changes.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The filter input event
   */
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setPage(1); // Reset to first page on filter change
  };

  /**
   * Exports the filtered products as a JSON file.
   */
  const handleExport = () => {
    const transformedData = filteredServices.map((item, index) => {
      // Safe subservices access
      const subservices = item?.subservices || [];

      // Collect all Subservice Names
      const subserviceNames = subservices.map((s) => s.name).join(", ");

      // Collect all Package Names from first subservice (as per your table logic)
      const firstSubservicePackages = subservices[0]?.packages || [];
      const packageNames = firstSubservicePackages
        .map((p) => p.name)
        .join(", ");

      // Duration & Price from first package of first subservice
      const duration = firstSubservicePackages[0]?.duration || "";
      const price = firstSubservicePackages[0]?.price || "";

      return {
        "Sr. No": index + 1,
        "Service Id": item?.addServiceId || "",
        "Service Name": item?.serviceName || "",
        "Sub Services": subserviceNames,
        Packages: packageNames,
        Duration: duration,
        Status: item?.status || "",
        "Cost (AED)": price,
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(transformedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Services Management");
    XLSX.writeFile(workbook, "ServicesManagement.xlsx");
  };

  const filterStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  };
  const handleNavigate = () => {
    route.push("/vendor/add-services");
  };
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] ">
      <VendorHeadingTitle
        title="Services"
        breadcrumbs={[{ label: "Dashboard", href: "#" }, { label: "Services" }]}
        showButton={true}
        buttonTitle="Add Services"
        onClick={handleNavigate}
      />
      <div className="bg-white rounded-lg shadow-md p-5">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
        />
        <TableComponent
          paginatedProducts={paginatedProducts}
          VendorServiceListRefetch={VendorServiceListRefetch}
          shouldRenderFallback={shouldRenderFallback}
        />
        <PaginationControls
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}
