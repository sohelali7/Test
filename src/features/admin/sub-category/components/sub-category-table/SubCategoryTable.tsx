"use client";

// import { useState } from "react";
import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteProductResponse,
  TSubCategory,
  useDeleteCategoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
// import { useRouter } from "next/navigation";

interface TableProps {
  paginatedProducts: TSubCategory[];
  singleSubCategoryRefetch: () => void;
  categoryList: { id: string; name: string }[]; // category list from parent
}

export function SubCategoryTable({
  paginatedProducts,
  singleSubCategoryRefetch,
  categoryList,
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

  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message);
    singleSubCategoryRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: productDelete, onDeleteCategory } =
    useDeleteCategoryMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const handleDeleteProduct = (id: string) => {
    onDeleteCategory(id);
  };

  console.log("CategoryList:", categoryList);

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
        console.log("categoryId:", item.categoryId);
        console.log("SubCategory:", item.id);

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
                <button
                // onClick={() => handleUpdateForm(item.id)}
                >
                  <FiEdit className="cursor-pointer text-gray-500 w-6 h-6" />
                </button>
                <button
                  disabled={productDelete}
                  onClick={() => handleDeleteProduct(item.id)}
                >
                  <MdDeleteOutline className="text-gray-500 w-[1.5rem] h-[1.5rem]" />
                </button>
              </div>
            );
        }
      }}
    />
  );
}
