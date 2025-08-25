"use client";

import { useState } from "react";
import { Table, Button } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import {
  IDeleteProductResponse,
  TMyBookingListResponseData,
  useDeleteBookingMutation,
} from "@/services";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { formatDate } from "@/services/apis/helpers";
import { IApiError } from "@/utils";

interface TableProps {
  paginatedProducts: TMyBookingListResponseData[];
  AdminCustomerListRefetch: () => void;
  shouldRenderBookingFallback: boolean;
}

export function BookingTable({
  paginatedProducts,
  AdminCustomerListRefetch,
  shouldRenderBookingFallback,
}: TableProps) {
  const route = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { isPending: productDelete, onDeleteBooking } =
    useDeleteBookingMutation({
      onSuccessCallback: (data: IDeleteProductResponse) => {
        toast.success(data.message);
        AdminCustomerListRefetch();
        setDeleteId(null);
      },
      onErrorCallback: (error: IApiError) => {
        toast.error(error.message);
        setDeleteId(null);
      },
    });

  const handleNavigate = (id: string) => route.push(`/admin/booking/${id}`);

  const confirmDelete = () => {
    if (deleteId) onDeleteBooking(deleteId);
  };

  const cancelDelete = () => setDeleteId(null);

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Order i'd": "orderId",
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
          "Order i'd": "min-w-[12rem] 2xl:min-w-[8vw]",
          Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
          Service: "min-w-[15rem] 2xl:min-w-[15vw]",
          "Order Date": "min-w-[10rem] 2xl:min-w-[10vw]",
          Status: "min-w-[8rem] 2xl:min-w-[8vw]",
          Total: "min-w-[8rem] 2xl:min-w-[8vw]",
          Action: "min-w-[10rem] 2xl:min-w-[8vw]",
        }}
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
        data={paginatedProducts}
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
                  <IoEyeOutline
                    className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                    onClick={() => handleNavigate(item.id)}
                  />
                  <button
                    disabled={productDelete}
                    onClick={() => setDeleteId(item?.id)}
                  >
                    <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </button>
                </div>
              );
          }
        }}
      />

      {/* ✅ Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[20rem] md:w-[30rem] 2xl:w-[30vw] 2xl:h-[8vw] text-center">
            <h2 className="text-[1rem] 2xl:text-[1vw] font-semibold mb-4">
              Are you sure you want to delete this booking?
            </h2>
            <div className="flex justify-center gap-4">
              <Button
                customeclass="2xl:h-[3vw] "
                title={productDelete ? "Deleting..." : "Confirm"}
                onClick={confirmDelete}
                isLoading={productDelete}
                variant="purple"
                widthClass="w-[8rem]"
              />
              <Button
                customeclass="2xl:h-[3vw] "
                title="Cancel"
                onClick={cancelDelete}
                variant="secondary"
                widthClass="w-[8rem]"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
