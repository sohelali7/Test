"use client";
import { useMemo, useState } from "react";
import {Pagination, TableComponent } from "./components";
import { TableFilterButton, VendorHeadingTitle } from "@/components";
import { useVendorGetOrderQuery } from "@/services";

/**
 * OrderManagement Component
 *
 * This component manages the inventory data, including filtering, pagination, and exporting data.
 *
 * Features:
 * - Filters products based on search input.
 * - Paginates the product list.
 * - Exports filtered products as a JSON file.
 */
export function AdminOrderManagement() {
  const { isError, isLoading, data,
    //  RefetchGetOrder
     } = 
  useVendorGetOrderQuery();
  const orderData = data ?? [];
  const hasNoData = orderData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const [filters, setFilters] = useState({
    Orderid: "",
    orderNumber:"",
    Customer: "",
    category: "",
    quantity:'',
    products: "",
    status: "",
    search: "",
  });
  const [page, setPage] = useState(1);
  const pageSize = 5;
   // Toggle switch state
   const [selectedOption, setSelectedOption] = useState("Order");

  const filteredProducts = useMemo(
    () =>
      orderData.filter((items) =>
        filters.search
          ? items.orderNumber
              .toLowerCase()
              .includes(filters.search.toLowerCase()) ||
              items?.orderItems[0]?.productId?.name
              ?.toLowerCase() 
              .includes(filters.search.toLowerCase()) ||
              items?.customerId?.name?.toLowerCase().includes(filters.search.toLowerCase())
          : true
      ),
    [orderData,filters]
  );
  const paginatedProducts = useMemo(
    () => filteredProducts.slice((page - 1) * pageSize, page * pageSize),
    [filteredProducts, page]
  );
  const totalPages = Math.ceil(filteredProducts.length / pageSize);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handleExport = () => {
    const dataStr = JSON.stringify(filteredProducts, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "products.json";
    a.click();
    URL.revokeObjectURL(url);
  };
  
  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw] ">
      <VendorHeadingTitle
        title="Order Management"
        breadcrumbs={[
          { label: "Dashboard", href: "/vendor" },
          { label: "Order Management" },
        ]}
      />
      <div className="bg-white rounded-lg shadow-md p-5">
        <TableFilterButton
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          showSwitch={true}
          switchOptions={["Order", "Booking"]}
          selectedSwitch={selectedOption}
          onSwitchChange={(val) => setSelectedOption(val)}
        />
        
        <TableComponent paginatedProducts={paginatedProducts} 
        //  VendorRefetchGetOrder={VendorRefetchGetOrder}
         />
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
