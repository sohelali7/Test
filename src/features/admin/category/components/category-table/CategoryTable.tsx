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
}

export function CategoryTable({
  paginatedProducts,
  categoryRefetch,
  onEditCategory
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
    categoryRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const handleUpdateForm = (item: TCategory) => {
    // route.push(`/admin/add-user/${id}`);
    onEditCategory(item)
  };

  // const handleUpdateSuccessCallback = () => {
  //   setEditVendorId(null);
  //   resetEditFields();
  //   AdminVendorListRefetch();
  //   toast.success("Vendor updated successfully");
  // };

  // const handleUpdateErrorCallback = (error: IApiError) => {
  //   toast.error(error.message);
  // };

  // const resetEditFields = () => {
  //   setEditName("");
  //   setEditStoreName("");
  //   setEditEmail("");
  //   setEditPhoneNumber("");
  //   setEditAddress("");
  //   setEditPhoto("");
  //   setEditStatus("");
  // };

  const { isPending: productDelete, onDeleteCategory } =
    useDeleteCategoryMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  // const { isPending, onUpdateVendorCustomerList } =
  //   useUpdateVendorCustomerListMutation({
  //     onSuccessCallback: handleUpdateSuccessCallback,
  //     onErrorCallback: handleUpdateErrorCallback,
  //   });

  const handleDeleteProduct = (id: string) => {
    onDeleteCategory(id);
  };

  // const handleEditVendor = (item: TAdminVendorListResponseData) => {
  //   setEditVendorId(item.id);
  //   setEditName(item.name || "");
  //   setEditStoreName(item.name || ""); // Assuming "name" is also seller name
  //   setEditEmail(item.email || "");
  //   setEditPhoneNumber(item.phoneNumber || "");
  //   setEditAddress(item.address || "");
  //   setEditPhoto(item.photo || "");
  //   setEditStatus(item.status || "");
  // };

  // const handleUpdateVendor = () => {
  //   if (!editVendorId) return;

  //   const payload = {
  //     listId: editVendorId,
  //     payload: {
  //       storeName: editStoreName,
  //       fullName: editName,
  //      email: editEmail,
  //       phoneNumber: editPhoneNumber,
  //       address: editAddress,
  //       photo: editPhoto,
  //       status: editStatus,
  //     },
  //   };

  //   onUpdateVendorCustomerList(payload);
  // };

  return (
    <Table
      headerStyles={{
        Id: "min-w-[10rem] 2xl:min-w-[8vw]",
        "Category Name": "min-w-[15rem] 2xl:min-w-[15vw]",

        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={["Id", "Category Name", "Action"]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        // const isEditing = editVendorId === item.id;

        switch (header) {
          case "Id":
            return item.id;

          case "Category Name":
            return item?.name;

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
