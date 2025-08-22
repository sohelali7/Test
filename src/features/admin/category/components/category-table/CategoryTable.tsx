"use client";

// import { useState } from "react";
import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteProductResponse,
  TCategory,
  useDeleteCategoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
// import { useRouter } from "next/navigation";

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
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message);
    categoryRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const handleUpdateForm = (item: TCategory) => {
    // route.push(`/admin/add-user/${id}`);
    onEditCategory(item);
  };

  const { isPending: productDelete, onDeleteCategory } =
    useDeleteCategoryMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const handleDeleteProduct = (id: string) => {
    onDeleteCategory(id);
  };
  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    Id: "id",
    "Category Name": "name",
  };

  return (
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
        // const isEditing = editVendorId === item.id;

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
                  onClick={() => handleDeleteProduct(item.id)}
                >
                  <MdDeleteOutline className="text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>
              </div>
            );
        }
      }}
    />
  );
}
