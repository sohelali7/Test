"use client";

import { IoEyeOutline } from "react-icons/io5";
import { Table } from "@/components";
import { TVendorOrderListResponseData } from "@/services";
import { formatDate } from "@/services/apis/helpers";
import { useRouter } from "next/navigation";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: TVendorOrderListResponseData[];
  shouldRenderFallback: boolean;
  // VendorInventoryRefetch: () => void;
}

export function TableComponent({
  paginatedProducts,
  shouldRenderFallback,
}: TableProps) {
  const router = useRouter();

  const handleNavigate = (id: string) => {
    router.push(`/vendor/orders/${id}`);
  };
  return (
    <Table
      headerStyles={{
        "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
        Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
        "Product": "min-w-[15rem] 2xl:min-w-[15vw]",
        Quantity: "min-w-[15rem] 2xl:min-w-[10vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Delivery Status": "min-w-[15rem] 2xl:min-w-[15vw]",
        Total: "min-w-[10rem] 2xl:min-w-[10vw]",
        "Payment Status": "min-w-[15rem] 2xl:min-w-[15vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        "Order ID",
        "Customer",
        "Product",
        "Quantity",
        "Order Date",
        "Delivery Status",
        "Total",
        "Payment Status",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        if (shouldRenderFallback) {
          return (
            <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
          );
        }
        switch (header) {
          case "Order ID":
            return item.orderNumber;
          case "Customer":
            return item?.customerId?.name;
          case "Product":
            const productName = item.orderItems[0]?.productId?.name || "";
            return productName.length > 18
              ? `${productName.slice(0, 18)}...`
              : productName;

          case "Quantity":
            return item.orderItems[0]?.quantity;
          case "Order Date":
            return formatDate(item.created_at);
          case "Delivery Status":
            return (
              <span
                className={
                  item.orderStatus === "PENDING"
                    ? "text-lightOrange"
                    : item.orderStatus === "PROCESSING"
                    ? "text-limeGreen"
                    : item.orderStatus === "ON_THE_WAY"
                    ? "text-blue-500"
                    : item.orderStatus === "COMPLETED"
                    ? "text-green-500"
                    : "text-gray-500"
                }
              >
                {item.orderStatus}
              </span>
            );
          case "Total":
            return item.totalAmount != null
              ? `AED ${item.totalAmount}`
              : "Null";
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
              <div
                className=" flex justify-center cursor-pointer text-gray-500"
                onClick={() => handleNavigate(item.id)}
              >
                <IoEyeOutline className=" flex justify-center cursor-pointer text-gray-500 w-[1.3rem] h-[1.3rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
              </div>
            );
          default:
            return null;
        }
      }}
    />
  );
}
