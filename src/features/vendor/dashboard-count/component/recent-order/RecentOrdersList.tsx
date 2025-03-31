"use client"
import { useMemo, useState } from "react";
import { Table, TableFilterButton, VendorTablePagination } from "@/components";
// import { productData } from "@/constants";
import { IoEyeOutline } from 'react-icons/io5';
import { FiEdit } from 'react-icons/fi';
import { useVendorGetRecentOrderQuery } from "@/services";
import { formatDate } from "@/utils";


export const RecentOrdersList = () => {   

  const { isError, isLoading, data,
    //  RefetchGetOrder
     } =
     useVendorGetRecentOrderQuery();
  const productData = data ?? [];
  const hasNoData = productData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

 
   const [filters, setFilters] = useState({
      Orderid: "",
      name:"",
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
            ? product?.name
                .toLowerCase()
                .includes(filters.search.toLowerCase()) ||
              product.category
                ?.toLowerCase()
                .includes(filters.search.toLowerCase()) ||
              product.id?.toLowerCase().includes(filters.search.toLowerCase()) ||
              product.created_at.includes(filters.search)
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
    <div className='bg-white  rounded-lg shadow-md p-5 mt-5'>
        <h3 className='font-semibold text-[1.2rem] 2xl:text-[1.2vw] mb-[1rem] 2xl:mb-[1vw]'>Recent Orders</h3>
        <TableFilterButton
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
        />
           <Table
              headerStyles={{
                "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
                "Customer": "min-w-[15rem] 2xl:min-w-[15vw]",
                "Product(S)": "min-w-[15rem] 2xl:min-w-[15vw]",
                "Quantity": "min-w-[10rem] 2xl:min-w-[10vw]",
                "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
                "Delivery Status": "min-w-[15rem] 2xl:min-w-[15vw]",
                "Total": "min-w-[10rem] 2xl:min-w-[10vw]",
                "Payment Status": "min-w-[15rem] 2xl:min-w-[15vw]",
                "Action": "min-w-[8rem] 2xl:min-w-[8vw]",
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
                    return item?.name;
                  case "Product(S)":
                    return item.products;
                  case "Quantity":
                    return item.Quantity;
                  case "Order Date":
                  return formatDate(item.created_at);
                  case "Delivery Status":
                    return (
                      <span
                        className={
                          item.deliveryMethod === "Delivered"
                            ? "text-green-500"
                            : item.deliveryMethod === "Cancelled"
                            ? "text-red-500"
                            : "text-yellow-500"
                        }
                      >
                        {item.deliveryMethod}
                      </span>
                    );
                  case "Total":
                    return `$${item.totalAmount}`;
                  case "Payment Status":
                    return (
                      <span
                        className={
                          item.paymentStatus === "Paid"
                            ? "text-green-500"
                            : "text-red-500"
                        }
                      >
                        {item.paymentStatus}
                      </span>
                    );
                  case "Action":
                    return (
                      <div className="flex justify-around items-center">
                                   <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
                                   <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                                   </div>
                    );
                  default:
                    return null;
                }
              }}
            />
              <VendorTablePagination page={page} setPage={setPage} totalPages={totalPages} />
    </div>
  )
}


      