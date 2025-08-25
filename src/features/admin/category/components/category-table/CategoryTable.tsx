"use client";

import { Button, Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteProductResponse,
  TCategory,
  useDeleteCategoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { useState } from "react";

interface TableProps {
  paginatedProducts: TCategory[];
  categoryRefetch: () => void;
  onEditCategory: (item: TCategory) => void;
  currentPage: number;
  pageSize: number;
}

export function CategoryTable({
  paginatedProducts,
  categoryRefetch,
  onEditCategory,
  currentPage,
  pageSize,
}: TableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDeleteProducts = (id: string) => {
    setDeleteId(id); // Popup open
  };

  const confirmDelete = () => {
    if (deleteId) {
      onDeleteCategory(deleteId); // API call on confirm
      setDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setDeleteId(null);
  };

  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message);
    categoryRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const handleUpdateForm = (item: TCategory) => {
    onEditCategory(item);
  };

  const { isPending: productDelete, onDeleteCategory } =
    useDeleteCategoryMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const columnKeyMap: Record<string, keyof TCategory> = {
    "Category Name": "name",
  };

  return (
    <>
      <Table
        columnKeyMap={columnKeyMap}
        variant="short"
        headerStyles={{
          "Sr. No": "min-w-[5rem] 2xl:min-w-[8vw]",
          "Category Name": "min-w-[10rem] 2xl:min-w-[10vw]",
          Action: "min-w-[5rem] 2xl:min-w-[5vw]",
        }}
        headers={["Sr. No", "Category Name", "Action"]}
        sortable={["Sr. No", "Category Name", "Action"]}
        data={paginatedProducts}
        renderCell={(item, header, index) => {
          switch (header) {
            case "Sr. No":
              return (currentPage - 1) * pageSize + (index + 1);
            case "Category Name":
              return item?.name || "";
            case "Action":
              return (
                <div className="flex justify-center items-center gap-2">
                  <button onClick={() => handleUpdateForm(item)}>
                    <FiEdit className="cursor-pointer text-gray-500 w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </button>
                  <button
                    disabled={productDelete}
                    onClick={() => handleDeleteProducts(item.id)} // ✅ Show confirmation popup
                  >
                    <MdDeleteOutline className="text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </button>
                </div>
              );
          }
        }}
      />

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[20rem] md:w-[30rem] 2xl:w-[30vw] 2xl:h-[8vw] text-center">
            <h2 className="text-[1rem] 2xl:text-[1vw] font-semibold mb-4">
              Are you sure you want to delete this record?
            </h2>
            <div className="flex justify-center gap-4">
              <Button
                customeclass="2xl:h-[3vw] "
                title={productDelete ? "Deleting..." : "Confirm"}
                onClick={confirmDelete}
                isLoading={productDelete}
                variant="purple" // Custom purple button
                widthClass="w-[8rem]"
              />
              <Button
                customeclass="2xl:h-[3vw]"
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
