"use client";

import { useMemo, useState } from "react";
import { TableFilterButton, VendorTablePagination } from "@/components";
import {
  TMyBookingListResponseData,
  TVendorOrderListResponseData,
  useVendorGetOrderQuery,
  useVendorMyBookingQuery,
} from "@/services";
import { BookingTable, OrderTable } from "./components";

export function AdminOrderManagement() {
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

  const orderData = orderListData || [];
  const bookingData = bookingListData || [];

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

  const [selectedOption, setSelectedOption] = useState("Order");

  const filteredData = useMemo(() => {
    const dataToFilter = selectedOption === "Order" ? orderData : bookingData;

    return dataToFilter.filter((product) => {
      if (!filters.search) return true;

      const searchTerm = filters.search.toLowerCase();

      if (selectedOption === "order") {
        // Type cast for safety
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

  const paginatedProducts = useMemo(
    () => filteredData.slice((page - 1) * pageSize, page * pageSize),
    [filteredData, page]
  );

  const totalPages = Math.ceil(filteredData.length / pageSize);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(filteredData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "products.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const selectedData = selectedOption === "Order" ? orderData : bookingData;
  const isSelectedLoading =
    selectedOption === "Order" ? isOrderLoading : isBookingLoading;
  const isSelectedError =
    selectedOption === "Order" ? isOrderError : isBookingError;
  const hasNoData = !selectedData || selectedData.length === 0;
  const shouldRenderFallback =
    isSelectedLoading || isSelectedError || hasNoData;

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-5 mt-5">
      <h3 className="font-semibold text-[1.2rem] 2xl:text-[1.2vw] mb-[1rem] 2xl:mb-[1vw]">
        Order Management
      </h3>

      <TableFilterButton
        filters={filters}
        handleFilterChange={handleFilterChange}
        handleExport={handleExport}
        showSwitch={true}
        switchOptions={["Order", "Booking"]}
        selectedSwitch={selectedOption}
        onSwitchChange={(val) => setSelectedOption(val)}
      />
      {selectedOption === "Order" ? (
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

      <VendorTablePagination
        page={page}
        setPage={setPage}
        totalPages={totalPages}
      />
    </div>
  );
}
