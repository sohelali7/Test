// Import required components and utilities
import { ModalCard, Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import {
  IDeleteProductResponse,
  TMyBookingListResponseData,
  useDeleteBookingMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { IoEyeOutline } from "react-icons/io5";
import { formatDate } from "@/services/apis/helpers";
import { FaUserPlus } from "react-icons/fa";
import { useState } from "react";
import { DropdownModalContent } from "@/features/admin/bookingdetails-admin/components/dropdown-Modal-Content";

// Define prop types for the BookingTable component
interface TableProps {
  paginatedProducts: TMyBookingListResponseData[]; // List of bookings to display
  AdminCustomerListRefetch: () => void; // Refetch function to refresh table data
  shouldRenderFallback: boolean;
}

// BookingTable component definition
export function BookingTable({
  paginatedProducts,
  AdminCustomerListRefetch,
  shouldRenderFallback,
}: TableProps) {
  const route = useRouter();

  const handleDeleteProduct = (id: string) => {
    onDeleteBooking(id);
  };

  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message);
    AdminCustomerListRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: productDelete, onDeleteBooking } =
    useDeleteBookingMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const handleNavigate = (id: string) => {
    route.push(`/admin/booking/${id}`);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [bookingId, setBookingID] = useState("");

  const handleAssignClick = (id: string) => {
    setIsModalOpen(true);
    setBookingID(id);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedStaff("");
  };

  const handleAssign = () => {
    setIsModalOpen(false);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Order Id": "id",
    "Customer": "customerName",
     "Service": "serviceName",
    "Order Date": "orderDate",
    "Status": "status",
    "Total": "totalAmount",
  };

  return (
    <>
      <Table
        columnKeyMap={columnKeyMap}
        variant="short"
        headerStyles={{
          "Order Id": "min-w-[12rem] 2xl:min-w-[8vw]",
          Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
          Service: "min-w-[15rem] 2xl:min-w-[15vw]",
          "Order Date": "min-w-[10rem] 2xl:min-w-[10vw]",
          Status: "min-w-[8rem] 2xl:min-w-[8vw]",
          Total: "min-w-[8rem] 2xl:min-w-[8vw]",
          Action: "min-w-[8rem] 2xl:min-w-[8vw]",
        }}
        headers={[
          "Order Id",
          "Customer",
          "Service",
          "Order Date",
          "Status",
          "Total",
          "Action",
        ]}
        sortable={[
          "Order Id",
          "Customer",
          "Service",
          "Order Date",
          "Status",
          "Total",
          "Action",
        ]}
        data={paginatedProducts}
        renderCell={(item, header) => {
          if (shouldRenderFallback) {
            return (
              <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
            );
          }
          switch (header) {
            case "Order Id":
              return item?.orderId;
            case "Customer":
              return item?.customerName;
            case "Service":
              return item?.serviceName;
            case "Order Date":
              return formatDate(item?.orderDate);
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
                      : "text-gray-400"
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
                  <IoEyeOutline
                    className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                    onClick={() => handleNavigate(item.id)}
                  />
                  <button
                    disabled={productDelete}
                    onClick={() => handleDeleteProduct(item?.id)}
                  >
                    <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </button>
                  {item?.status === "Rejected" ? (
                    <button onClick={() => handleAssignClick(item?.id)}>
                      <FaUserPlus className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    </button>
                  ) : null}
                </div>
              );
          }
        }}
      />

      {/* Modal Card should be inside return */}
      <ModalCard
        isOpen={isModalOpen}
        onClose={handleCancel}
        title="Assign Order"
      >
        <DropdownModalContent
          bookingId={bookingId}
          selected={selectedStaff}
          onChange={setSelectedStaff}
          onCancel={handleCancel}
          onConfirm={handleAssign}
        />
      </ModalCard>
    </>
  );
}
