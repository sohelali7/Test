import { IoEyeOutline } from "react-icons/io5";
import { Table } from "@/components";
import { IOrder } from "@/constants";

// Define Table Props with Order type
interface TableProps {
  /** Paginated list of order data to display in the table */
  paginatedProducts: IOrder[];
}

/**
 * Renders a dynamic, sortable order table with custom cell rendering.
 *
 * @param paginatedProducts - Array of paginated order data.
 * @returns JSX.Element - A responsive and sortable table for displaying order details.
 */
export function TableComponent({ paginatedProducts }: TableProps) {
  /**
   * Maps human-readable table headers to actual data keys in the order object.
   * Used for sorting and value extraction.
   */
  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Order ID": "id",
    Customer: "customer",
    "Product(S)": "products",
    Category: "category",
    Quantity: "stockQuantity",
    "Order Date": "orderDate",
    "Delivery Status": "deliveryStatus",
    Total: "total",
    "Payment Status": "paymentStatus",
    Status: "status",
  };

  return (
    <Table
      columnKeyMap={columnKeyMap}
      variant="short"
      /**
       * Tailwind-based responsive width styles for each column header.
       */
      headerStyles={{
        "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
        Customer: "min-w-[10rem] 2xl:min-w-[15vw]",
        "Product(S)": "min-w-[10rem] 2xl:min-w-[15vw]",
        Quantity: "min-w-[10rem] 2xl:min-w-[10vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Delivery Status": "min-w-[12rem] 2xl:min-w-[15vw]",
        Total: "min-w-[10rem] 2xl:min-w-[10vw]",
        "Payment Status": "min-w-[12rem] 2xl:min-w-[15vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      /**
       * Headers to display in the table UI.
       */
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
      /**
       * Headers that can be sorted by clicking.
       */
      sortable={[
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
      /**
       * Custom cell rendering based on header type.
       */
      renderCell={(item, header) => {
        switch (header) {
          case "Order ID":
            return item.id;
          case "Customer":
            return item.customer;
          case "Product(S)":
            return Array.isArray(item.products)
              ? item.products.join(", ")
              : item.products;
          case "Quantity":
            return item.stockQuantity;
          case "Order Date":
            return item.orderDate;
          case "Delivery Status":
            return (
              <span
                className={
                  item.deliveryStatus === "Delivered"
                    ? "text-green-500"
                    : item.deliveryStatus === "Cancelled"
                    ? "text-red-500"
                    : "text-yellow-500"
                }
              >
                {item.deliveryStatus}
              </span>
            );
          case "Total":
            return `AED ${item.total}`;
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
              <div className="flex justify-center items-center">
                <IoEyeOutline className="cursor-pointer text-gray-500 w-5 h-5" />
              </div>
            );
          default:
            return null;
        }
      }}
    />
  );
}
