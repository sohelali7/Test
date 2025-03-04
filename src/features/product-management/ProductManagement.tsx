"use client";
import { useMemo, useState } from "react";
import { IoEyeOutline } from "react-icons/io5";
import { GoDownload } from "react-icons/go";
import { IoFilterSharp } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";

import { FaAngleRight,FaAngleLeft } from "react-icons/fa6";
import { Button, InputField, Table } from "@/components";
import { productData } from "@/constants";

export function ProductManagement() {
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

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return productData.filter((product) =>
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
    );
  }, [filters]);

  // Pagination logic
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, page]);

  // Handle filter change
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  // Export Data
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
    <div className="bg-gray-50 px-[1rem] md:px-[4rem] py-[2rem] md:py-[4rem] ">
      <h2 className=" mb-7 text-[1.5rem] 2xl:text-[1.5vw] font-bold ">Order Management</h2>
    <div className="bg-white rounded-lg shadow-md p-5">
      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between mb-4">
        <InputField
          type="text"
          name="search"
          value={filters.search}
          onChange={handleFilterChange}
          placeholder="Search"
          customClassName="bg-transparent border-2 border-gray-300 2xl:h-[3vw]"
          lefticon={
            <CiSearch className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
          }
        />
        <div className=" flex justify-between items-center w-[15rem] 2xl:w-[17vw] ">
          <Button
            title="Filter"
            variant="CustomBtn"
            customeclass=""
            onClick={handleExport}
            rightIcon={
              <IoFilterSharp className="w-[2rem] h-[1.3rem] 2xl:w-[2vw] 2xl:h-[1.5vw] " />
            }
          />
          <Button
            title="Export"
            variant="CustomBtn"
            customeclass=""
            onClick={handleExport}
            rightIcon={
              <GoDownload className="w-[2rem] h-[1.3rem] 2xl:w-[2vw] 2xl:h-[1.5vw] " />
            }
          />
        </div>
      </div>

      <Table
        headerStyles={{
          "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
          Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
          "Product(S)": "min-w-[15rem] 2xl:min-w-[15vw]",
          Quantity: "min-w-[10rem] 2xl:min-w-[10vw]",
          "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
          "Delivery Status": "min-w-[10rem] 2xl:min-w-[10vw]",
          Total: "min-w-[10rem] 2xl:min-w-[10vw]",
          "Payment Status": "min-w-[10rem] 2xl:min-w-[15vw]",
          Action: "min-w-[8rem] 2xl:min-w-[8vw]",
        }}
        headers={[
          "Order ID",
          "Customer",
          "Product(S)",
          "Quantity",
          "Order Date",
          "Delivery Status",
          "Total",
          "Payment Status",
          "Action",
        ]}
        data={paginatedProducts}
        renderCell={(item, header) => {
          switch (header) {
            case "Order ID":
              return item.id;
            case "Customer":
              return item.customer;
            case "Product(S)":
              return item.products;
            case "Quantity":
              return item.quantity;
            case "Order Date":
              return item.orderDate;
            case "Delivery Status":
              return (
                <span
                  className={` 
                    ${
                      item.deliveryStatus === "Delivered"
                        ? "text-green-500 "
                        : item.deliveryStatus === "Cancelled"
                        ? "text-red-500"
                        : item.deliveryStatus === "Pending"
                        ? "text-yellow-500"
                        : "text-gray-500"
                    }`}
                >
                  {item.deliveryStatus}
                </span>
              );
            case "Total":
              return `$${item.total}`;
            case "Payment Status":
              return (
                <span
                  className={` 
                    ${
                      item.paymentStatus === "Paid"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                >
                  {item.paymentStatus}
                </span>
              );
            case "Action":
              return (
                <p className="cursor-pointer flex justify-center items-center text-gray-500">
                  <IoEyeOutline className="w-[2rem] h-[1.3rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
                </p>
              );
            default:
              return null;
          }
        }}
      />

      {/* Pagination */}
      <div className="flex justify-between mt-4">
        <span className="mx-4">
          Page {page} of {Math.ceil(filteredProducts.length / pageSize)}
        </span>
        <div className=" w-[7rem] 2xl:w-[7vw] flex justify-between ">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="border border-gray-200 p-1 rounded"
          >
            <FaAngleLeft className="w-[2rem] h-[1.3rem] 2xl:w-[2vw] 2xl:h-[1.5vw] "/>
          </button>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === Math.ceil(filteredProducts.length / pageSize)}
            className="border border-gray-200 p-1 rounded-lg "
          >
            <FaAngleRight className="w-[2rem] h-[1.3rem] 2xl:w-[2vw] 2xl:h-[1.5vw]"/>
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
