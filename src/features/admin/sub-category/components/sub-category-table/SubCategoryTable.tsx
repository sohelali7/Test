"use client";

import { useState } from "react";
import { Button, Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteSubCategoryResponse,
  TSubCategory,
  useDeleteSubCategoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";

interface TableProps {
  paginatedProducts: TSubCategory[];
  singleSubCategoryRefetch: () => void;
  onEditSubCategory: (item: TSubCategory) => void;
  currentPage: number;
  pageSize: number;
}

export function SubCategoryTable({
  paginatedProducts,
  singleSubCategoryRefetch,
  onEditSubCategory,
  currentPage,
  pageSize,
}: TableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDeleteSuccessCallback = (data: IDeleteSubCategoryResponse) => {
    toast.success(data.message);
    singleSubCategoryRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: productDelete, onDeleteSubCategory } =
    useDeleteSubCategoryMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const handleDeleteProduct = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      onDeleteSubCategory(deleteId);
      setDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setDeleteId(null);
  };

  const handleUpdateForm = (item: TSubCategory) => {
    onEditSubCategory(item);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Sub Category": "name",
    "Parent Category": "categoryId",
  };

  return (
    <>
      <Table
        columnKeyMap={columnKeyMap}
        variant="short"
        headerStyles={{
          "Sr. No": "min-w-[10rem] 2xl:min-w-[8vw]",
          "Sub Category": "min-w-[10rem] 2xl:min-w-[15vw]",
          "Parent Category": "min-w-[10rem] 2xl:min-w-[15vw]",
          Action: "min-w-[5rem] 2xl:min-w-[8vw]",
        }}
        headers={["Sr. No", "Sub Category", "Parent Category", "Action"]}
        sortable={["Sr. No", "Sub Category", "Parent Category", "Action"]}
        data={paginatedProducts}
        renderCell={(item, header, index) => {
          switch (header) {
            case "Sr. No":
              return (currentPage - 1) * pageSize + (index + 1);
            case "Parent Category":
              return item?.categoryId.name;
            case "Action":
              return (
                <div className="flex justify-center items-center gap-2">
                  <button onClick={() => handleUpdateForm(item)}>
                    <FiEdit className="cursor-pointer text-gray-500 w-6 h-6 2xl:w-[2vw] 2xl:h-[2vw]" />
                  </button>
                  <button
                    disabled={productDelete}
                    onClick={() => handleDeleteProduct(item.id)}
                  >
                    <MdDeleteOutline className="text-gray-500 w-[1.5rem] 2xl:w-[2vw] h-[1.5rem] 2xl:h-[2vw]" />
                  </button>
                </div>
              );
          }
        }}
      />

      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[20rem] md:w-[30rem] 2xl:w-[30vw] 2xl:h-[8vw] text-center">
            <h2 className="text-[1rem] 2xl:text-[1vw] font-semibold mb-4">
              Are you sure you want to delete this sub-category?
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
