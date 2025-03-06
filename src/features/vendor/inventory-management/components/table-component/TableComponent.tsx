import { IoEyeOutline } from "react-icons/io5";
import { Table } from "@/components";
import { IOrder } from "@/constants";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";


// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: IOrder[];
}

export function TableComponent({ paginatedProducts }: TableProps) {
  return (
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
            return `$${item.total}`;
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
            return   ( <div className="flex justify-around items-center">
                          <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
                          <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                          <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                          </div>)
          default:
            return null;
        }
      }}
    />
  );
}
