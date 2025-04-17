import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import {
  IDeleteProductResponse,
  TVendorOrderListResponseData,
  useDeleteInventoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { formatDate } from "@/services/apis/helpers";
import { IoEyeOutline } from "react-icons/io5";

// Define props for OrderTable component
interface TableProps {
  paginatedProducts: TVendorOrderListResponseData[]; // Array of paginated order data
  RefetchGetOrder: () => void; // Function to refetch orders after deletion
}

// OrderTable component for displaying list of vendor orders in table format
export function OrderTable({ paginatedProducts, RefetchGetOrder }: TableProps) {
  const router = useRouter(); // Next.js router for navigation

  // Handle delete action for product
  const handleDeleteProduct = (id: string) => {
    onDeleteInventory(id);
  };

  // Success callback after deleting product
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message); // Show success toast
    RefetchGetOrder(); // Refetch updated order list
  };

  // Error callback if delete fails
  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message); // Show error toast
  };

  // Hook to delete product from inventory with success and error callbacks
  const { isPending: productDelete, onDeleteInventory } =
    useDeleteInventoryMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  // Navigate to order details page
  const handleNavigate = (id: string) => {
    router.push(`/admin/orders/${id}`);
  };

  return (
    <Table
      // Custom styles for each header column
      headerStyles={{
        "Order ID": "min-w-[8rem] 2xl:min-w-[8vw]",
        Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
        "Product(S)": "min-w-[15rem] 2xl:min-w-[15vw]",
        Quantity: "min-w-[15rem] 2xl:min-w-[10vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Delivery Status": "min-w-[15rem] 2xl:min-w-[15vw]",
        Total: "min-w-[10rem] 2xl:min-w-[10vw]",
        "Payment Status": "min-w-[15rem] 2xl:min-w-[15vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      // Table headers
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
      // Data to be displayed in the table
      data={paginatedProducts}
      // Function to render data inside each table cell based on header
      renderCell={(item, header) => {
        switch (header) {
          case "Order ID":
            return item.orderNumber;
          case "Customer":
            return item?.customerId?.name;
          case "Product(S)":
            return item?.orderItems[0]?.productId?.name;
          case "Quantity":
            return item.orderItems[0]?.quantity;
          case "Order Date":
            return formatDate(item.created_at); // Format order date
          case "Delivery Status":
            return (
              <span
                className={
                  item.deliveryMethod === "Delivered"
                    ? "text-green-500"
                    : item.deliveryMethod === "Cancelled"
                    ? "text-red-500"
                    : item.deliveryMethod === "Pending"
                    ? "text-yellow-500"
                    : "text-blue-500" // Default color for other statuses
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
                {/* View order details icon */}
                <div
                  className=" flex justify-center cursor-pointer text-gray-500"
                  onClick={() => handleNavigate(item.id)}
                >
                  <IoEyeOutline className=" flex justify-center cursor-pointer text-gray-500 w-[1.3rem] h-[1.3rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
                </div>

                {/* Delete order icon */}
                <button
                  disabled={productDelete}
                  onClick={() => handleDeleteProduct(item?.id)}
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
