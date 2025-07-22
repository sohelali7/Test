"use client";

// import { useState } from "react";
import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteSubCategoryResponse,
  TSubCategory,
  useDeleteSubCategoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
// import { useRouter } from "next/navigation";

interface TableProps {
  paginatedProducts: TSubCategory[];
  singleSubCategoryRefetch: () => void;
  onEditSubCategory: (item: TSubCategory) => void;
}

export function SubCategoryTable({
  paginatedProducts,
  singleSubCategoryRefetch,
  onEditSubCategory,
}: TableProps) {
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
    onDeleteSubCategory(id);
  };
  const handleUpdateForm = (item: TSubCategory) => {
    onEditSubCategory(item);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    Id: "id",
    "Sub Category": "name",
    "Parent Category": "categoryId",
  };

  return (
    <Table
      columnKeyMap={columnKeyMap}
      variant="short"
      headerStyles={{
        // Id: "min-w-[10rem] 2xl:min-w-[8vw]",
        "Sub Category": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Parent Category": "min-w-[15rem] 2xl:min-w-[15vw]",
        Action: "min-w-[5rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        // "Id",
        "Sub Category",
        "Parent Category",
        "Action",
      ]}
      sortable={[
        // "Id",
        "Sub Category",
        "Parent Category",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        switch (header) {
          // case "Id":
          //   return item.id;

          case "Sub Category":
            return item?.name;

          case "Parent Category":
            return item?.categoryId.name;

          case "Action":
            return (
              <div className="flex justify-center items-center gap-2">
                <button onClick={() => handleUpdateForm(item)}>
                  <FiEdit className="cursor-pointer text-gray-500 w-6 h-6  2xl:w-[2vw] 2xl:h-[2vw]" />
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
  );
}
