"use client";

import { useState } from "react";
import { Button, Table } from "@/components";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import {
  IProductManagementListResponseData,
  IVendorDeleteProductResponse,
  useAuthStore,
  useDeleteProductsMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { formatDate } from "@/services/apis/helpers";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

interface TableProps {
  paginatedProducts: IProductManagementListResponseData[];
  ProductManagementListRefetch: () => void;
  shouldRenderFallback: boolean;
}

export function TableComponent({
  paginatedProducts,
  ProductManagementListRefetch,
  shouldRenderFallback,
}: TableProps) {
  const router = useRouter();
  const { activeSession } = useAuthStore();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDeleteSuccessCallback = (data: IVendorDeleteProductResponse) => {
    toast.success(data.message);
    ProductManagementListRefetch();
    setDeleteId(null);
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
    setDeleteId(null);
  };

  const { isPending: productDelete, onDeleteProducts } =
    useDeleteProductsMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const roleData = activeSession?.user?.role;
  type UserRole = "admin" | "vendor";

  const handleUpdateForm = (id: string, role: UserRole) => {
    const basePath = role === "admin" ? "admin" : "vendor";
    router.push(`/${basePath}/add-product/${id}`);
  };

  const confirmDelete = () => {
    if (deleteId) onDeleteProducts(deleteId);
  };

  const cancelDelete = () => setDeleteId(null);

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Product ID": "id",
    "Product Name": "name",
    Category: "category",
    Quantity: "quantity",
    Price: "price",
    Offers: "discount",
    "Date Added": "created_at",
    Status: "status",
  };

  return (
    <>
      <Table
        columnKeyMap={columnKeyMap}
        variant="short"
        headerStyles={{
          "Product ID": "min-w-[8rem] 2xl:min-w-[8vw]",
          "Product Name": "min-w-[15rem] 2xl:min-w-[18vw]",
          Category: "min-w-[10rem] 2xl:min-w-[15vw]",
          Quantity: "min-w-[5rem] 2xl:min-w-[10vw]",
          Price: "min-w-[10rem] 2xl:min-w-[15vw]",
          Offers: "min-w-[5rem] 2xl:min-w-[10vw]",
          "Date Added": "min-w-[12rem] 2xl:min-w-[15vw]",
          Status: "min-w-[5rem] 2xl:min-w-[8vw]",
          Action: "min-w-[10rem] 2xl:min-w-[8vw]",
        }}
        headers={[
          "Product ID",
          "Product Name",
          "Category",
          "Quantity",
          "Price",
          "Offers",
          "Date Added",
          "Status",
          "Action",
        ]}
        sortable={[
          "Product ID",
          "Product Name",
          "Category",
          "Quantity",
          "Price",
          "Offers",
          "Date Added",
          "Status",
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
            case "Product ID":
              return item?.productId;
            case "Product Name":
              const productName = item?.name || "";
              return productName.length > 18
                ? productName.slice(0, 18) + "..."
                : productName;

            case "Category":
              return item?.category?.name;
            case "Quantity":
              return item?.stockQuantity;
            case "Price":
              return item?.price;
            case "Offers":
              return `${item?.discount}%`;
            case "Date Added":
              return formatDate(item?.created_at);
            case "Status":
              return (
                <span
                  className={
                    item?.status === "Active"
                      ? "text-green-500"
                      : item?.status === "inActive"
                      ? "text-red-500"
                      : "text-yellow-500"
                  }
                >
                  {item.status}
                </span>
              );
            case "Action":
              return (
                <div className="flex justify-center items-center gap-2">
                  <button
                    onClick={() =>
                      handleUpdateForm(item?.id, roleData as UserRole)
                    }
                  >
                    <FiEdit className="cursor-pointer text-gray-500 w-6 h-6 2xl:w-[2vw] 2xl:h-[2vw]" />
                  </button>
                  <button
                    disabled={productDelete}
                    onClick={() => setDeleteId(item.id)}
                  >
                    <MdDeleteOutline className="cursor-pointer text-gray-500 w-6 h-6 2xl:w-[2vw] 2xl:h-[2vw]" />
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
              Are you sure you want to delete this product?
            </h2>
            <div className="flex justify-center gap-4">
              <Button
                customeclass="2xl:h-[3vw]"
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
