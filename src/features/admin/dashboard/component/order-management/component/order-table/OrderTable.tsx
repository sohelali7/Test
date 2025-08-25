"use client";

import { useState } from "react";
import { Table, Button } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import {
  IDeleteProductResponse,
  TVendorOrderListResponseData,
  useDeleteOrderMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { formatDate } from "@/services/apis/helpers";

interface TableProps {
  paginatedProducts: TVendorOrderListResponseData[];
  RefetchGetOrder: () => void;
  shouldRenderOrderFallback: boolean;
}

export function OrderTable({
  paginatedProducts,
  RefetchGetOrder,
  shouldRenderOrderFallback,
}: TableProps) {
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { isPending: productDelete, onDeleteOrder } = useDeleteOrderMutation({
    onSuccessCallback: (data: IDeleteProductResponse) => {
      toast.success(data.message);
      RefetchGetOrder();
      setDeleteId(null);
    },
    onErrorCallback: (error: IApiError) => {
      toast.error(error.message);
      setDeleteId(null);
    },
  });

  const handleNavigate = (id: string) => {
    router.push(`/admin/orders/${id}`);
  };

  const confirmDelete = () => {
    if (deleteId) onDeleteOrder(deleteId);
  };

  const cancelDelete = () => setDeleteId(null);

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Order i'd": "orderNumber",
    "Order Date": "created_at",
    "Delivery Status": "orderStatus",
    Total: "totalAmount",
    "Payment Status": "paymentStatus",
  };

  const customSortHandlers: Record<
    string,
    (
      a: (typeof paginatedProducts)[number],
      b: (typeof paginatedProducts)[number]
    ) => number
  > = {
    Customer: (a, b) =>
      (a.customerId?.name || "").localeCompare(b.customerId?.name || ""),
    Products: (a, b) =>
      (a.orderItems?.[0]?.productId?.name || "").localeCompare(
        b.orderItems?.[0]?.productId?.name || ""
      ),
    Quantity: (a, b) =>
      Number(a.orderItems?.[0]?.quantity || 0) -
      Number(b.orderItems?.[0]?.quantity || 0),
  };

  return (
    <>
      <Table
        columnKeyMap={columnKeyMap}
        customSortHandlers={customSortHandlers}
        variant="short"
        headerStyles={{
          "Order i'd": "min-w-[8rem] 2xl:min-w-[8vw]",
          Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
          Products: "min-w-[15rem] 2xl:min-w-[15vw]",
          Quantity: "min-w-[15rem] 2xl:min-w-[10vw]",
          "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
          "Delivery Status": "min-w-[15rem] 2xl:min-w-[15vw]",
          Total: "min-w-[10rem] 2xl:min-w-[10vw]",
          "Payment Status": "min-w-[15rem] 2xl:min-w-[15vw]",
          Action: "min-w-[8rem] 2xl:min-w-[8vw]",
        }}
        headers={[
          "Order i'd",
          "Customer",
          "Products",
          "Quantity",
          "Order Date",
          "Delivery Status",
          "Total",
          "Payment Status",
          "Action",
        ]}
        sortable={[
          "Order i'd",
          "Customer",
          "Products",
          "Quantity",
          "Order Date",
          "Delivery Status",
          "Total",
          "Payment Status",
          "Action",
        ]}
        data={paginatedProducts}
        renderCell={(item, header) => {
          if (shouldRenderOrderFallback) {
            return (
              <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
            );
          }
          switch (header) {
            case "Order i'd":
              return item.orderNumber;
            case "Customer":
              return item?.customerId?.name;
            case "Products":
              return item?.orderItems[0]?.productId?.name;
            case "Quantity":
              return item.orderItems[0]?.productId?.stockQuantity;
            case "Order Date":
              return formatDate(item.created_at);
            case "Delivery Status":
              return (
                <span
                  className={
                    item.orderStatus === "PENDING"
                      ? "text-lightOrange"
                      : item.orderStatus === "PROCESSING"
                      ? "text-darkGreen"
                      : item.orderStatus === "ON_THE_WAY"
                      ? "text-blue-500"
                      : item.orderStatus === "COMPLETED"
                      ? "text-bgDelivered"
                      : "text-gray-500"
                  }
                >
                  {item.orderStatus}
                </span>
              );
            case "Total":
              return item.totalAmount != null
                ? `AED ${item.totalAmount}`
                : "Null";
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
                <div className="flex justify-center items-center gap-2">
                  <div
                    className="flex justify-center cursor-pointer text-gray-500"
                    onClick={() => handleNavigate(item.id)}
                  >
                    <IoEyeOutline className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </div>
                  <button
                    disabled={productDelete}
                    onClick={() => setDeleteId(item.id)}
                  >
                    <MdDeleteOutline className="cursor-pointer w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] text-gray-500" />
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
              Are you sure you want to delete this order?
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
