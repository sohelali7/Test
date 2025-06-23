"use client";
import { useMemo, useState } from "react";
import { Filters, Pagination, TableComponent } from "./components";
import { VendorHeadingTitle } from "@/components";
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
export function OrderManagement() {
  const { isError, isLoading, data,
    //  RefetchGetOrder
     } =
  useVendorGetOrderQuery();
  const productData = useMemo(() => data ?? [], [data]);
  const hasNoData = productData.length === 0;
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

  const filteredProducts = useMemo(
    () =>
      productData.filter((items) =>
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
    [productData,filters]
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

  const filterStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status,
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
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]  ">
      <VendorHeadingTitle
        title="Order Management"
        breadcrumbs={[
          { label: "Dashboard", href: "/vendor" },
          { label: "Order Management" },
        ]}
      />
      <div className="bg-white rounded-lg shadow-md p-5">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
        />
        <TableComponent
          paginatedProducts={paginatedProducts}
          //  VendorRefetchGetOrder={VendorRefetchGetOrder}
          shouldRenderFallback={shouldRenderFallback}
        />
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
