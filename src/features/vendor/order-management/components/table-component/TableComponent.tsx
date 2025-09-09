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

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Order ID": "orderNumber",
    "Order Date": "created_at",
    "Delivery Status": "orderStatus",
    Total: "totalAmount",
    "Payment Status": "paymentStatus",
  };

  const customSortHandlers: Record<
    string,
    (
      a: (typeof paginatedProducts)[number],
      b: (typeof paginatedProducts)[number]
    ) => number
  > = {
    Customer: (a, b) =>
      (a.customerId?.name || "").localeCompare(b.customerId?.name || ""),

    Product: (a, b) =>
      (a.orderItems?.[0]?.productId?.name || "").localeCompare(
        b.orderItems?.[0]?.productId?.name || ""
      ),

    Quantity: (a, b) =>
      Number(a.orderItems?.[0]?.quantity || 0) -
      Number(b.orderItems?.[0]?.quantity || 0),
  };

  return (
    <Table
      columnKeyMap={columnKeyMap}
      customSortHandlers={customSortHandlers}
      variant="short"
      headerStyles={{
        "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
        Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
        Product: "min-w-[15rem] 2xl:min-w-[15vw]",
        Quantity: "min-w-[8rem] 2xl:min-w-[10vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Delivery Status": "min-w-[15rem] 2xl:min-w-[15vw]",
        Total: "min-w-[10rem] 2xl:min-w-[10vw]",
        "Payment Status": "min-w-[12rem] 2xl:min-w-[15vw]",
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
      sortable={[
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
        console.log(
          "item.orderItems[0]?.productId?.name ",
          item.orderItems[0]?.productId?.name
        );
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
                    ? "text-darkBlue"
                    : item.orderStatus === "COMPLETED"
                    ? "text-limeGreen"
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
                  item.paymentStatus === "Paid" ||
                  item.paymentStatus === "COMPLETED"
                    ? "text-limeGreen"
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
