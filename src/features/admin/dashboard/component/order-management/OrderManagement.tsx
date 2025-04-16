"use client";

import { useMemo, useState } from "react";
import { TableFilterButton, VendorTablePagination } from "@/components";

import { useVendorGetOrderQuery, useVendorMyBookingQuery } from "@/services";
import { BookingTable, OrderTable } from "./component";

export function OrderManagement() {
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

    return dataToFilter.filter((product) =>
      filters.search
        ? product?.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
          product?.customerId?.name
            ?.toLowerCase()
            .includes(filters.search.toLowerCase())
        : true
    );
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
      {selectedOption === "Customer" ? (
        <OrderTable
          paginatedProducts={paginatedProducts}
          RefetchGetOrder={RefetchGetOrder}
        />
      ) : (
        <BookingTable
          paginatedProducts={paginatedProducts}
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
