"use client";

import { useMemo, useState } from "react";
import * as XLSX from "xlsx";
import {
  VendorHeadingTitle,
  PaginationControls,
} from "@/components";
import {
  TMyBookingListResponseData,
  TVendorOrderListResponseData,
  useVendorGetOrderQuery,
  useVendorMyBookingQuery,
} from "@/services";
import { BookingTable, Filters, OrderTable } from "./components";
import { formatDate } from "@/services/apis/helpers";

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

  const orderData = useMemo(() => orderListData || [], [orderListData]);
  const bookingData = useMemo(() => bookingListData || [], [bookingListData]);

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
      const searchTerm = filters.search.toLowerCase();
      const statusFilter = filters.status.toLowerCase();

      if (selectedOption === "Order") {
        const order = product as TVendorOrderListResponseData;

        const matchesSearch =
          !searchTerm ||
          order.orderNumber?.toLowerCase().includes(searchTerm) ||
          order?.orderItems[0]?.productId?.name
            ?.toLowerCase()
            .includes(searchTerm) ||
          order.customerId.name?.toLowerCase().includes(searchTerm);

        const matchesStatus =
          !statusFilter ||
          order.orderStatus?.toLowerCase().includes(statusFilter);

        return matchesSearch && matchesStatus;
      }

      if (selectedOption === "Booking") {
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

  const paginatedProducts = useMemo(
    () => filteredData.slice((page - 1) * pageSize, page * pageSize),
    [filteredData, page]
  );

  const totalPages = Math.ceil(filteredData.length / pageSize);

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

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

 const handleExport = () => {
    if (selectedOption === "Order") {
      const transformedData = (
        filteredData as TVendorOrderListResponseData[]
      ).map((item, index) => ({
        "Sr. No": index + 1,
        "Order ID": item?.orderNumber || "",
        Customer: item?.customerId?.name || "",
        Product:
          item?.orderItems?.length > 0
            ? item?.orderItems[0]?.productId?.name
            : "",
        Quantity:
          item?.orderItems?.length > 0 ? item?.orderItems[0]?.quantity : "",
        "Order Date": formatDate(item?.created_at) || "",
        "Delivery Status": item?.orderStatus || "",
        "Total Amount (AED)": item?.totalAmount || "0",
      }));

      const worksheet = XLSX.utils.json_to_sheet(transformedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Order Management");
      XLSX.writeFile(workbook, "Order Management.xlsx");
    } else if (selectedOption === "Booking") {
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
      XLSX.writeFile(workbook, "Booking Management.xlsx");
    }
  }; 

  const selectedData = selectedOption === "Order" ? orderData : bookingData;
  const isSelectedLoading =
    selectedOption === "Order" ? isOrderLoading : isBookingLoading;
  const isSelectedError =
    selectedOption === "Order" ? isOrderError : isBookingError;

  const hasNoData = !selectedData || selectedData.length === 0;
  const shouldRenderFallback =
    isSelectedLoading || isSelectedError || hasNoData;

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      <VendorHeadingTitle
        title="Orders & Services"
        breadcrumbs={[
          { label: "Dashboard", href: "/admin/orders" },
          { label: "Orders & Services" },
        ]}
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          showSwitch={true}
          switchOptions={["Order", "Booking"]}
          selectedSwitch={selectedOption}
          onSwitchChange={(val) => setSelectedOption(val)}
          filterStatus={
            selectedOption === "Order" ? filterOrderStatus : filterBookingStatus
          }
        />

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

        <PaginationControls
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}
