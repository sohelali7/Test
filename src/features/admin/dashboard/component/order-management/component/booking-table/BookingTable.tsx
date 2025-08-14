// Import required components and utilities
import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import {
  IDeleteProductResponse,
  TMyBookingListResponseData,
  useDeleteBookingMutation,
} from "@/services";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { IoEyeOutline } from "react-icons/io5";
import { formatDate } from "@/services/apis/helpers";
import { IApiError } from "@/utils";

// Define prop types for the BookingTable component
interface TableProps {
  paginatedProducts: TMyBookingListResponseData[]; // List of bookings to display
  AdminCustomerListRefetch: () => void; // Refetch function to refresh table data
  shouldRenderBookingFallback: boolean;
}

// BookingTable component definition
export function BookingTable({
  paginatedProducts,
  AdminCustomerListRefetch,
  shouldRenderBookingFallback,
}: TableProps) {
  const route = useRouter();

  // Delete handler that calls the mutation
  const handleDeleteProduct = (id: string) => {
    onDeleteBooking(id); // Trigger delete mutation
  };

  // Callback when delete is successful
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message); // Show success toast
    AdminCustomerListRefetch(); // Refetch the updated booking list
  };

  // Callback when delete fails
  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message); // Show error toast
  };

  // Use mutation hook with success and error callbacks
  const { isPending: productDelete, onDeleteBooking } =
    useDeleteBookingMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  // Navigate to inventory edit page on eye icon click
  const handleNavigate = (id: string) => {
    route.push(`/admin/booking/${id}`);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Order i'd": "orderId",
    Customer: "customerName",
    Service: "serviceName",
    "Order Date": "orderDate",
    Status: "status",
    Total: "totalAmount",
  };

  return (
    <Table
      columnKeyMap={columnKeyMap}
      variant="short"
      // Column-specific style overrides
      headerStyles={{
        "Order i'd": "min-w-[12rem] 2xl:min-w-[8vw]",
        Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
        Service: "min-w-[15rem] 2xl:min-w-[15vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[10vw]",
        Status: "min-w-[8rem] 2xl:min-w-[8vw]",
        Total: "min-w-[8rem] 2xl:min-w-[8vw]",
        Action: "min-w-[10rem] 2xl:min-w-[8vw]",
      }}
      // Table column headers
      headers={[
        "Order i'd",
        "Customer",
        "Service",
        "Order Date",
        "Status",
        "Total",
        "Action",
      ]}
      sortable={[
        "Order i'd",
        "Customer",
        "Service",
        "Order Date",
        "Status",
        "Total",
        "Action",
      ]}
      // Data to render in table
      data={paginatedProducts}
      // Define how each cell should be rendered based on header
      renderCell={(item, header) => {
        if (shouldRenderBookingFallback) {
          return (
            <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
          );
        }
        switch (header) {
          case "Order i'd":
            return item?.orderId;
          case "Customer":
            return item?.customerName;
          case "Service":
            return item?.serviceName;
          case "Order Date":
            return formatDate(item?.orderDate); // Format date using helper
          case "Status":
            return (
              <span
                className={
                  item?.status === "Accepted"
                    ? "text-green-500"
                    : item?.status === "Rejected"
                    ? "text-red-500"
                    : item?.status === "Pending"
                    ? "text-yellow-500"
                    : "text-gray-400 "
                }
              >
                {item?.status}
              </span>
            );
          case "Total":
            return item?.totalAmount;
          case "Action":
            return (
              <div className="flex justify-center items-center gap-2">
                {/* View details icon */}
                <IoEyeOutline
                  className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] "
                  onClick={() => handleNavigate(item.id)}
                />
                {/* Delete button/icon */}
                <button
                  disabled={productDelete} // Disable while deleting
                  onClick={() => handleDeleteProduct(item?.id)}
                >
                  <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>
              </div>
            );
        }
      }}
    />
  );
}
