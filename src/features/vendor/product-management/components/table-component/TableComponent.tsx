import { IoEyeOutline } from "react-icons/io5";
import { Table } from "@/components";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { IProductManagementListResponseData } from "@/services";

/**
 * Interface defining the props for the TableComponent.
 * @property {IProductManagementListResponseData[]} paginatedProducts - The list of products to be displayed in the table.
 */
interface TableProps {
  paginatedProducts: IProductManagementListResponseData[];
}

/**
 * TableComponent - A reusable table component for displaying product details.
 * 
 * @param {TableProps} props - The properties object.
 * @returns {JSX.Element} - The table component displaying product data.
 */
export function TableComponent({ paginatedProducts }: TableProps) {
  return (
    <Table
      headerStyles={{
        "Order ID": "min-w-[12rem] 2xl:min-w-[8vw]",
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
        "Product ID",
        "Product Name",
        "Category",
        "Quantity",
        "Price",
        "Offers",
        " Date Added",
        "Status",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        switch (header) {
          case "Product ID":
            return item.id;
          case "Product Name":
            return item.name;
          case "Category":
            return item.category;
          case "Quantity":
            return item.quantity;
          case "Price":
            return item.price;
          case "Offers":
            return item.discount;
          case "Date Added":
            return item.created_at;
          case "Status":
            return (
              <span
                className={
                  item.status === "Delivered"
                    ? "text-green-500"
                    : item.status === "Cancelled"
                    ? "text-red-500"
                    : "text-yellow-500"
                }
              >
                {item.status}
              </span>
            );
          case "Total":
            return `$${item.offer}`;
          case "Payment Status":
            return (
              <span
                className={
                  item.offer === "Paid" ? "text-green-500" : "text-red-500"
                }
              >
                {item.discount}
              </span>
            );
          case "Action":
            return (
              <div className="flex justify-around items-center">
                <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
                <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
              </div>
            );
          default:
            return null;
        }
      }}
    />
  );
}