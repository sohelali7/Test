import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import { TVendorInventoryResponseData } from "@/services";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: TVendorInventoryResponseData[];
}

export function TableComponent({ paginatedProducts }: TableProps) {
  return (
    <Table
      headerStyles={{
        "Product ID": "min-w-[8rem] 2xl:min-w-[8vw]",
        "Product Name": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Category": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Quantity": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Unit Price": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Total Value": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Supplier": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Status": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Action": "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        "Product ID",
        "Product Name",
        "Category",
        "Quantity",
        "Unit Price",
        "Total Value",
        "Supplier",
        "Status",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        switch (header) {
          case "Product ID":
            return item.id;
          case "Product Name":
            return item.productName;
          case "Category":
            return item.categories;
          case "Quantity":
            return item.productName;
          case "Unit Price":
            return `$${(+item.unitPrice || 0).toFixed(2)}`;
          case "Total Value":
            return `$${(+item.totalValue || 0).toFixed(2)}`;
          case "Supplier":
            // If supplier is an object, extract the name or stringify it
            return typeof item.supplier === "object"
              ? item.supplier || "-"
              : item.supplier;
          case "Status":
            return (
              <span
                className={
                  item?.status === "IN_STOCK"
                    ? "text-green-500"
                    : item.status === "OUT_OF_STOCK"
                    ? "text-red-500"
                    : item.status === "DISCONTINUED"
                    ? "text-yellow-500"
                    : ""
                }
              >
                {item.status}
              </span>
            );
          case "Action":
            return (
              <div className="flex justify-around items-center">
                <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
              </div>
            );
        }
      }}
    />
  );
}
