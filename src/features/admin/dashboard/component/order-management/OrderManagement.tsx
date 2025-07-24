"use client";

import { useMemo, useState } from "react";
import { TableFilterButton, PaginationControls } from "@/components";
import {
  TMyBookingListResponseData,
  TVendorOrderListResponseData,
  useVendorGetOrderQuery,
  useVendorMyBookingQuery,
} from "@/services";
import { BookingTable, OrderTable } from "./component";
import * as XLSX from "xlsx";
import { formatDate } from "@/services/apis/helpers";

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
      const searchTerm = filters.search.toLowerCase();
      const statusFilter = filters.status.toLowerCase();

      if (selectedOption === "order") {
        const order = product as TVendorOrderListResponseData;

        const matchesSearch =
          !searchTerm ||
          order.orderNumber?.toLowerCase().includes(searchTerm) ||
          order.customerId.name?.toLowerCase().includes(searchTerm);

        const matchesStatus =
          !statusFilter ||
          order.orderStatus?.toLowerCase().includes(statusFilter);

        return matchesSearch && matchesStatus;
      }

      if (selectedOption === "booking") {
        const booking = product as TMyBookingListResponseData;

        const matchesSearch =
          !searchTerm ||
          booking.id?.toLowerCase().includes(searchTerm) ||
          booking.serviceName?.toLowerCase().includes(searchTerm) ||
          booking.customerName?.toLowerCase().includes(searchTerm);

        const matchesStatus =
          !statusFilter || booking.status?.toLowerCase().includes(statusFilter);

        return matchesSearch && matchesStatus;
      }

      return true;
    });
  }, [selectedOption, filters, orderData, bookingData]);

  // PaginationControls Logic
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
    if (selectedOption === "order") {
      const transformedData = (
        filteredData as TVendorOrderListResponseData[]
      ).map((item, index) => ({
        "Sr. No": index + 1,
        "Order ID": item?.orderNumber || "",
        Customer: item?.customerId?.name || "",
        Product: item?.orderItems?.[0]?.productId?.name || "",
        Quantity: item?.orderItems?.[0]?.quantity || "",
        "Order Date": formatDate(item?.created_at) || "",
        "Delivery Status": item?.orderStatus || "",
        "Total Amount (AED)": item?.totalAmount || "0",
      }));

      const worksheet = XLSX.utils.json_to_sheet(transformedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Order Management");
      XLSX.writeFile(workbook, "Order Management.xlsx");
    } else if (selectedOption === "booking") {
      const transformedData = (
        filteredData as TMyBookingListResponseData[]
      ).map((item, index) => ({
        "Sr. No": index + 1,
        "Order Id": item?.orderId || "",
        Customer: item?.customerName || "",
        Service: item?.serviceName || "",
        "Order Date": formatDate(item?.orderDate) || "",
        Status: item?.status || "",
        "Total Amount (AED)": item?.totalAmount || "0",
      }));

      const worksheet = XLSX.utils.json_to_sheet(transformedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Booking Management");
      XLSX.writeFile(workbook, "Bookings.xlsx");
    }
  };

  const orderHasNoData = !orderData;
  const shouldRenderOrderFallback =
    isOrderLoading || isOrderError || orderHasNoData;
  console.log(shouldRenderOrderFallback);

  const bookingHasNoData = !bookingData;
  const shouldRenderBookingFallback =
    isBookingLoading || isBookingError || bookingHasNoData;
  console.log(shouldRenderBookingFallback);

  function filterOrderStatus(status: string): void {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  }

  function filterBookingStatus(status: string): void {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-5 mt-5">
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
        filterStatus={
          selectedOption === "order" ? filterOrderStatus : filterBookingStatus
        }
      />

      {/*  Show table based on selection */}
      {selectedOption === "order" ? (
        <OrderTable
          paginatedProducts={
            paginatedProducts as TVendorOrderListResponseData[]
          }
          RefetchGetOrder={RefetchGetOrder}
          shouldRenderOrderFallback={shouldRenderOrderFallback}
        />
      ) : (
        <BookingTable
          paginatedProducts={paginatedProducts as TMyBookingListResponseData[]}
          AdminCustomerListRefetch={RefetchMyBooking}
          shouldRenderBookingFallback={shouldRenderBookingFallback}
        />
      )}

      {/*  PaginationControls Component */}
      <PaginationControls
        page={page}
        setPage={setPage}
        totalPages={totalPages}
      />
    </div>
  );
}
