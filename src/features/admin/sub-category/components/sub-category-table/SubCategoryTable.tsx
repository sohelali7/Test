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
  // const [editVendorId, setEditVendorId] = useState<string | null>(null);
  // const [editName, setEditName] = useState<string>("");
  // const [editStoreName, setEditStoreName] = useState<string>("");
  // const [editEmail, setEditEmail] = useState<string>("");
  // const [editPhoneNumber, setEditPhoneNumber] = useState<string>("");
  // const [editAddress, setEditAddress] = useState<string>("");
  // const [editPhoto, setEditPhoto] = useState<string>("");
  // const [editStatus, setEditStatus] = useState<string>("");
  // const route = useRouter();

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
    // route.push(`/admin/add-user/${id}`);
    onEditSubCategory(item);
  };

  return (
    <Table
      headerStyles={{
        Id: "min-w-[10rem] 2xl:min-w-[8vw]",
        "Sub Category": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Parent Category": "min-w-[15rem] 2xl:min-w-[15vw]",
        Action: "min-w-[5rem] 2xl:min-w-[8vw]",
      }}
      headers={["Id", "Sub Category", "Parent Category", "Action"]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        switch (header) {
          case "Id":
            return item.id;

          case "Sub Category":
            return item?.name;

          case "Parent Category":
            return item?.categoryId.name;

          case "Action":
            return (
              <div className="flex justify-around items-center gap-2">
                <button onClick={() => handleUpdateForm(item)}>
                  <FiEdit className="cursor-pointer text-gray-500 w-6 h-6  2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>
                <button
                  disabled={productDelete}
                  onClick={() => handleDeleteProduct(item.id)}
                >
                  <MdDeleteOutline className="text-gray-500 w-[1.5rem] 2xl:w-[1.7vw] h-[1.5rem] 2xl:h-[1.7vw]" />
                </button>
              </div>
            );
        }
      }}
    />
  );
}
