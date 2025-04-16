import { IoEyeOutline } from "react-icons/io5";
import { Table } from "@/components";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import {
  TMyBookingListResponseData,
} from "@/services";

/**
 * Interface defining the props for the TableComponent.
 * @property {TMyBookingListResponseData[]} myBookingListProducts - The list of products to be displayed in the table.
 */

interface TableProps {
  myBookingListProducts: TMyBookingListResponseData[];
  // MyBookingRefetch: () => void;
}

/**
 * TableComponent - A reusable table component for displaying product details.
 *
 * @param {TableProps} props - The properties object.
 * @returns {JSX.Element} - The table component displaying product data.
 */
<<<<<<< Updated upstream
export function TableComponent({
  myBookingListProducts,
  // MyBookingRefetch,
}: TableProps) {

=======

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
>>>>>>> Stashed changes

  return (
    <Table
      headerStyles={{
        "Order ID": "min-w-[12rem] 2xl:min-w-[8vw]",
        "Customer": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Service": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[10vw]",
        Status: "min-w-[8rem] 2xl:min-w-[8vw]",
        Total: "min-w-[8rem] 2xl:min-w-[8vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        "Order ID",
        "Customer",
        "Service",
        "Order Date",
        "Status",
        "Total",
        "Action",
      ]}
      data={myBookingListProducts}
      renderCell={(item, header) => {
        switch (header) {
          case "Order ID":
            return item?.orderId;
          case "Customer":
            return item?.customerName;
          case "Service":
            return item?.serviceName;
          case "Order Date":
            return item?.orderDate;
          case "Status":
            return item?.status;
          case "Total":
            return item?.totalAmount;
          case "Status":
            return (
              <span
                className={
                  item?.status === "Accepted"
                    ? "text-green-500"
                    : item?.status === "Rejected"
                    ? "text-red-500"
                    : "text-yellow-500"
                }
              >
                {item?.status}
              </span>
            );
          
          case "Action":
            return (
              <div className="flex justify-around items-center">
                <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
                <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                <button
                  // disabled={productDelete}
                  // onClick={() => handleDeleteProduct(item?.id)}
                >
                  <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>
              </div>
            );
          default:
            return null;
        }
      }}
    />
  );
}
