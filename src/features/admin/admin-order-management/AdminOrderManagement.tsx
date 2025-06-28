"use client";

import { useMemo, useState } from "react";
import * as XLSX from "xlsx";
import {
  TableFilterButton,
  VendorHeadingTitle,
  VendorTablePagination,
} from "@/components";
import {
  TMyBookingListResponseData,
  TVendorOrderListResponseData,
  useVendorGetOrderQuery,
  useVendorMyBookingQuery,
} from "@/services";
import { BookingTable, OrderTable } from "./components";

export function AdminOrderManagement() {
  // Fetch order data using custom hook
  const {
    isError: isOrderError,
    isLoading: isOrderLoading,
    data: orderListData,
    RefetchGetOrder,
  } = useVendorGetOrderQuery();

  // Fetch booking data using custom hook
  const {
    isError: isBookingError,
    isLoading: isBookingLoading,
    data: bookingListData,
    RefetchMyBooking,
  } = useVendorMyBookingQuery();

  // Set default values if data is undefined
  const orderData = orderListData || [];
  const bookingData = bookingListData || [];

  // Filter state
  const [filters, setFilters] = useState({
    Orderid: "",
    name: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });

  // Pagination states
  const [page, setPage] = useState(1);
  const pageSize = 5;

  // Toggle between "Order" and "Booking" views
  const [selectedOption, setSelectedOption] = useState("Order");

  // Apply filtering based on selected view and search input
  const filteredData = useMemo(() => {
    const dataToFilter = selectedOption === "Order" ? orderData : bookingData;

    return dataToFilter.filter((product) => {
      if (!filters.search) return true;

      const searchTerm = filters.search.toLowerCase();

      if (selectedOption === "order") {
        const order = product as TVendorOrderListResponseData;

        return (
          order.orderNumber?.toLowerCase().includes(searchTerm) ||
          order.customerId.name?.toLowerCase().includes(searchTerm)
        );
      }

      if (selectedOption === "booking") {
        const booking = product as TMyBookingListResponseData;

        return (
          booking.id?.toLowerCase().includes(searchTerm) ||
          booking.serviceName?.toLowerCase().includes(searchTerm) ||
          booking.customerName?.toLowerCase().includes(searchTerm) ||
          booking.status?.toLowerCase().includes(searchTerm)
        );
      }

      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOption, filters]);

  // Paginate filtered data
  const paginatedProducts = useMemo(
    () => filteredData.slice((page - 1) * pageSize, page * pageSize),
    [filteredData, page]
  );

  // Calculate total number of pages
  const totalPages = Math.ceil(filteredData.length / pageSize);

  // Export current filtered data as JSON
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
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
    XLSX.writeFile(workbook, "users.xlsx");
  };

  // Set values depending on which tab is active
  const selectedData = selectedOption === "Order" ? orderData : bookingData;
  const isSelectedLoading =
    selectedOption === "Order" ? isOrderLoading : isBookingLoading;
  const isSelectedError =
    selectedOption === "Order" ? isOrderError : isBookingError;

  // Determine if fallback should be shown
  const hasNoData = !selectedData || selectedData.length === 0;
  const shouldRenderFallback =
    isSelectedLoading || isSelectedError || hasNoData;

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      {/* Heading */}
      {/* <h3 className="font-semibold text-[1.2rem] 2xl:text-[1.2vw] mb-[1rem] 2xl:mb-[1vw]">
        Order Management
      </h3> */}
      <VendorHeadingTitle
        title="Orders & Services"
        breadcrumbs={[
          { label: "Dashboard", href: "/admin/orders" },
          { label: "Orders & Services" },
        ]}
      />

      {/* Filter and toggle switch */}
      <div className="bg-white rounded-lg shadow-md p-5">
        <TableFilterButton
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          showSwitch={true}
          filterStatus={filterStatus}
          switchOptions={["Order", "Booking"]}
          selectedSwitch={selectedOption}
          onSwitchChange={(val) => setSelectedOption(val)}
        />

        {/* Conditional table rendering based on selected view */}
        {selectedOption === "Order" ? (
          <OrderTable
            paginatedProducts={
              paginatedProducts as TVendorOrderListResponseData[]
            }
            RefetchGetOrder={RefetchGetOrder}
            shouldRenderFallback={shouldRenderFallback}
          />
        ) : (
          <BookingTable
            paginatedProducts={
              paginatedProducts as TMyBookingListResponseData[]
            }
            AdminCustomerListRefetch={RefetchMyBooking}
            shouldRenderFallback={shouldRenderFallback}
          />
        )}

        {/* Pagination component */}
        <VendorTablePagination
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}
