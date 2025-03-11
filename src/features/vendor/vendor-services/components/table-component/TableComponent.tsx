import { IoEyeOutline } from "react-icons/io5";
import { Table } from "@/components";
// import { IOrder } from "@/constants";
import { FiEdit } from "react-icons/fi";
import { IVendorServiceListResponseData } from "@/services";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: IVendorServiceListResponseData[];
}

export function TableComponent({ paginatedProducts }: TableProps) {
  return (
    <Table
      headerStyles={{
        "ID": "min-w-[8rem] 2xl:min-w-[8vw]",
        "Service": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Category": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Sub Services": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Duration": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Status": "min-w-[15rem] 2xl:min-w-[15vw]",
         "Cost": "min-w-[10rem] 2xl:min-w-[10vw]",
       
        "Action": "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        "ID",
        "Service",
        "Category",
        "Sub Services",
        "Duration",
        "Status",
        "Cost",
       "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        switch (header) {
          case "ID":
            return item.id;
          case "Service":
            return item.service;
          case "Category":
            return item.category;
          case "Sub Services":
            return item.quantity;
          case "Duration":
            return item.orderDate;
          case " Status":
             return item.status;
              case " Cost":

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
                {item?.paymentStatus}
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
  );
}
