"use client";
import { useMemo, useState } from "react";
import { productData } from "@/constants";
import {  Pagination, TableComponent } from "./components";
import { TableFilterButton, VendorHeadingTitle } from "@/components";

/**
 * MyBooking Component
 *
 * This component manages the Admin booking  data, including filtering, pagination, and exporting data.
 *
 * Features:
 * - Filters products based on search input.
 * - Paginates the product list.
 * - Exports filtered products as a JSON file.
 */
export function AdminBooking() {
  const [filters, setFilters] = useState({
    Orderid: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });
  const [page, setPage] = useState(1);
  const [selectedOption, setSelectedOption] = useState("Order");
  const pageSize = 5;

  const filteredProducts = useMemo(
    () =>
      productData.filter((product) =>
        filters.search
          ? product.customer
              .toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            product.category
              ?.toLowerCase()
              .includes(filters.search.toLowerCase()) ||
            product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
            product.orderDate.includes(filters.search)
          : true
      ),
    [filters]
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

  return (
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw] ">
      <VendorHeadingTitle
        title="My Booking"
        breadcrumbs={[
          { label: "Dashboard", href: "#" },
          { label: "My Booking" },
        ]}
      />
      <div className="bg-white rounded-lg shadow-md p-5">
         {/* Table Filters (Search, Export, etc.) */}
             <TableFilterButton
               filters={filters}
               handleFilterChange={handleFilterChange}
               handleExport={handleExport}
               showSwitch={true}
               switchOptions={["Order", "Booking"]}
               selectedSwitch={selectedOption}
               onSwitchChange={(val) => setSelectedOption(val)}
             />

        <TableComponent paginatedProducts={paginatedProducts} />
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
