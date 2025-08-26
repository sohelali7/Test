import { ModalCard, Table, Button } from "@/components";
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

interface TableProps {
  paginatedProducts: TMyBookingListResponseData[];
  AdminCustomerListRefetch: () => void;
  shouldRenderFallback: boolean;
}

export function BookingTable({
  paginatedProducts,
  AdminCustomerListRefetch,
  shouldRenderFallback,
}: TableProps) {
  const route = useRouter();

  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [bookingId, setBookingID] = useState("");

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState("");

  const { isPending: productDelete, onDeleteBooking } =
    useDeleteBookingMutation({
      onSuccessCallback: (data: IDeleteProductResponse) => {
        toast.success(data.message);
        AdminCustomerListRefetch();
        setDeleteId("");
        setIsDeleteModalOpen(false);
      },
      onErrorCallback: (error: IApiError) => {
        toast.error(error.message);
        setDeleteId("");
        setIsDeleteModalOpen(false);
      },
    });

  const handleNavigate = (id: string) => {
    route.push(`/admin/booking/${id}`);
  };

  const handleAssignClick = (id: string) => {
    setIsAssignModalOpen(true);
    setBookingID(id);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const handleAssignCancel = () => {
    setIsAssignModalOpen(false);
    setSelectedStaff("");
  };

  const handleAssignConfirm = () => {
    setIsAssignModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (deleteId) {
      onDeleteBooking(deleteId);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteId("");
    setIsDeleteModalOpen(false);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Order ID": "id",
    Customer: "customerName",
    Service: "serviceName",
    "Order Date": "orderDate",
    Status: "status",
    Total: "totalAmount",
  };

  return (
    <>
      <Table
        columnKeyMap={columnKeyMap}
        variant="short"
        headerStyles={{
          "Order ID": "min-w-[12rem] 2xl:min-w-[8vw]",
          Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
          Service: "min-w-[15rem] 2xl:min-w-[15vw]",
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
        sortable={[
          "Order ID",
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
            case "Order ID":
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
                    onClick={() => handleDeleteClick(item?.id)}
                  >
                    <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </button>
                  {item?.status === "Rejected" && (
                    <button onClick={() => handleAssignClick(item?.id)}>
                      <FaUserPlus className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    </button>
                  )}
                </div>
              );
          }
        }}
      />

      {/* Assign Modal */}
      <ModalCard
        isOpen={isAssignModalOpen}
        onClose={handleAssignCancel}
        title="Assign Order"
      >
        <DropdownModalContent
          bookingId={bookingId}
          selected={selectedStaff}
          onChange={setSelectedStaff}
          onCancel={handleAssignCancel}
          onConfirm={handleAssignConfirm}
        />
      </ModalCard>

      {/* Delete Confirmation Modal */}
      <ModalCard
        isOpen={isDeleteModalOpen}
        onClose={handleDeleteCancel}
        title="Confirm Delete"
      >
        <p className="text-gray-700 mb-4">
          Are you sure you want to delete this booking?
        </p>
        <div className="flex justify-center gap-4">
          <Button
            customeclass="2xl:h-[3vw] "
            title={productDelete ? "Deleting..." : "Confirm"}
            onClick={handleDeleteConfirm}
            isLoading={productDelete}
            variant="purple"
            widthClass="w-[8rem]"
          />
          <Button
            customeclass="2xl:h-[3vw] "
            title="Cancel"
            onClick={handleDeleteCancel}
            variant="secondary"
            widthClass="w-[8rem]"
          />
        </div>
      </ModalCard>
    </>
  );
}
