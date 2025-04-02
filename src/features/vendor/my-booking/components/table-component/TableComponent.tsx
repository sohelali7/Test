import { IoEyeOutline } from "react-icons/io5";
import { Table } from "@/components";
import { IOrder } from "@/constants";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: IOrder[];
}

export function TableComponent({ paginatedProducts }: TableProps) {
  return (
    <Table
      variant="short"
      // Define column width styles for responsiveness
      headerStyles={{
        "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
        "Customer": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Product(S)": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Quantity": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Delivery Status": "min-w-[12rem] 2xl:min-w-[15vw]",
        "Total": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Payment Status": "min-w-[12rem] 2xl:min-w-[15vw]",
        "Action": "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      // Define table headers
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
      // Define sortable columns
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
      renderCell={(item, header) => {
        switch (header) {
          case "Order ID":
            return item.id; // Display order ID
          case "Customer":
            return item.customer; // Display customer name
          case "Product(S)":
            // Convert product array to string if it's an array
            return Array.isArray(item.products)
              ? item.products.join(", ")
              : item.products;
          case "Quantity":
            return item.stockQuantity; // Show stock quantity
          case "Order Date":
            return item.orderDate; // Show order date
          case "Delivery Status":
            return (
              <span
                className={
                  item.deliveryStatus === "Delivered"
                    ? "text-green-500" // Green for delivered orders
                    : item.deliveryStatus === "Cancelled"
                    ? "text-red-500" // Red for cancelled orders
                    : "text-yellow-500" // Yellow for pending orders
                }
              >
                {item.deliveryStatus}
              </span>
            );
          case "Total":
            return `AED ${item.total}`; // Display total price with $ sign
          case "Payment Status":
            return (
              <span
                className={
                  item.paymentStatus === "Paid"
                    ? "text-green-500" // Green if paid
                    : "text-red-500" // Red if unpaid
                }
              >
                {item.paymentStatus}
              </span>
            );
          case "Action":
            return (
              <div className=" flex justify-center items-center">
                <IoEyeOutline className="cursor-pointer text-gray-500 w-5 h-5 " />
              </div>
            );
          default:
            return null;
        }
      }}
    />
  );
}
