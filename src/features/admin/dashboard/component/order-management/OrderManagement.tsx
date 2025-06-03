"use client";

import { useMemo, useState } from "react";
import { TableFilterButton, VendorTablePagination } from "@/components";
import {
  TMyBookingListResponseData,
  TVendorOrderListResponseData,
  useVendorGetOrderQuery,
  useVendorMyBookingQuery,
} from "@/services";
import { BookingTable, OrderTable } from "./component";
import * as XLSX from "xlsx";

export function OrderManagement() {
  // API calls for Order and Booking
  const {
    isError: isOrderError,
    isLoading: isOrderLoading,
    data: orderListData,
    RefetchGetOrder,
  } = useVendorGetOrderQuery();

  const {
    isError: isBookingError,
    isLoading: isBookingLoading,
    data: bookingListData,
    RefetchMyBooking,
  } = useVendorMyBookingQuery();

  const orderData = useMemo(() => orderListData || [], [orderListData]);
  const bookingData = useMemo(() => bookingListData || [], [bookingListData]);
  

  //  Filter values stored in state
  const [filters, setFilters] = useState({
    Orderid: "",
    name: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });

  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [selectedOption, setSelectedOption] = useState("order");

  //  Filter logic based on selected tab (order or booking)
  const filteredData = useMemo(() => {
    const dataToFilter = selectedOption === "order" ? orderData : bookingData;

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
  }, [selectedOption, filters, orderData, bookingData]);

  // Pagination Logic
  const paginatedProducts = useMemo(
    () => filteredData.slice((page - 1) * pageSize, page * pageSize),
    [filteredData, page]
  );

  const totalPages = Math.ceil(filteredData.length / pageSize);

  // Input field changes for filters
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  //  Exporting filtered data as JSON file
  // Export to Excel
  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
    XLSX.writeFile(workbook, "users.xlsx");
  };
 
  //  Fallback logic alag-alag component ke liye

  //  Order ke liye loading, error aur no-data check
  const orderHasNoData = !orderData || orderData.length === 0;
  const shouldRenderOrderFallback =
    isOrderLoading || isOrderError || orderHasNoData;
    console.log(shouldRenderOrderFallback);

  // Booking ke liye loading, error aur no-data check
  const bookingHasNoData = !bookingData || bookingData.length === 0;
  const shouldRenderBookingFallback =
    isBookingLoading || isBookingError || bookingHasNoData;
    console.log(shouldRenderBookingFallback);

  // selectedOption ke basis pe fallback component dikhana
  // if (selectedOption === "order" && shouldRenderOrderFallback) {
  //   return <p className="text-center py-10">Loading or no data available...</p>;
  // }

  // if (selectedOption === "booking" && shouldRenderBookingFallback) {
  //   return <p className="text-center py-10">Loading or no data available...</p>;
  // }

  function filterStatus(status: string): void {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-5 mt-5">
      <h3 className="font-semibold text-[1.2rem] 2xl:text-[1.2vw] mb-[1rem] 2xl:mb-[1vw]">
        Order Management
      </h3>

      {/*  Table Filter & Switch for Order / Booking */}
      <TableFilterButton
        filters={filters}
        handleFilterChange={handleFilterChange}
        handleExport={handleExport}
        showSwitch={true}
        switchOptions={["order", "booking"]}
        selectedSwitch={selectedOption}
        onSwitchChange={(val) => setSelectedOption(val.toLowerCase())}
        filterStatus={filterStatus}
      />

      {/*  Show table based on selection */}
      {selectedOption === "order" ? (
        <OrderTable
          paginatedProducts={
            paginatedProducts as TVendorOrderListResponseData[]
          }
          RefetchGetOrder={RefetchGetOrder}
        />
      ) : (
        <BookingTable
          paginatedProducts={paginatedProducts as TMyBookingListResponseData[]}
          AdminCustomerListRefetch={RefetchMyBooking}
        />
      )}

      {/*  Pagination Component */}
      <VendorTablePagination
        page={page}
        setPage={setPage}
        totalPages={totalPages}
      />
    </div>
  );
}
