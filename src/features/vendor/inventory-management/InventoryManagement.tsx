"use client";
import { useMemo, useState } from "react";
import { productData } from "@/constants";
import { Filters, Pagination, TableComponent } from "./components";

export function InventoryManagement() {
  const [filters, setFilters] = useState({
    Orderid: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
  });
  const [page, setPage] = useState(1);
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
    <div className="bg-gray-50 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[5vw] ">
      <div className="my-7">
        <h2 className=" text-[1.5rem] 2xl:text-[1.5vw] font-bold ">
          InventoryManagement
        </h2>
        <div className=" flex flex-row  text-[1rem] 2xl:text-[1vw] font-medium ">
          <span>Dashboard</span> {">"}
          <span>Inventory Management</span>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md p-5">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
        />
        <TableComponent paginatedProducts={paginatedProducts} />
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
