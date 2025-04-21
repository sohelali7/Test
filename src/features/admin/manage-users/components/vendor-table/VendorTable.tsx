"use client";

import { useState } from "react";
import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteProductResponse,
  TAdminVendorListResponseData,
  useAdminDeleteVendorListMutation,
  useUpdateVendorCustomerListMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { formatDate } from "@/services/apis/helpers";

interface TableProps {
  paginatedProducts: TAdminVendorListResponseData[];
  AdminVendorListRefetch: () => void;
}

export function VendorTable({
  paginatedProducts,
  AdminVendorListRefetch,
}: TableProps) {
  const [editVendorId, setEditVendorId] = useState<string | null>(null);
  const [editName, setEditName] = useState<string>("");
  const [editStoreName, setEditStoreName] = useState<string>("");
  const [editEmail, setEditEmail] = useState<string>("");
  const [editPhoneNumber, setEditPhoneNumber] = useState<string>("");
  const [editAddress, setEditAddress] = useState<string>("");
  const [editPhoto, setEditPhoto] = useState<string>("");
  const [editStatus, setEditStatus] = useState<string>("");

  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message);
    AdminVendorListRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const handleUpdateSuccessCallback = () => {
    setEditVendorId(null);
    resetEditFields();
    AdminVendorListRefetch();
    toast.success("Vendor updated successfully");
  };

  const handleUpdateErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const resetEditFields = () => {
    setEditName("");
    setEditStoreName("");
    setEditEmail("");
    setEditPhoneNumber("");
    setEditAddress("");
    setEditPhoto("");
    setEditStatus("");
  };

  const { isPending: productDelete, onDeleteVendorList } =
    useAdminDeleteVendorListMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const { isPending, onUpdateVendorCustomerList } =
    useUpdateVendorCustomerListMutation({
      onSuccessCallback: handleUpdateSuccessCallback,
      onErrorCallback: handleUpdateErrorCallback,
    });

  const handleDeleteProduct = (id: string) => {
    onDeleteVendorList(id);
  };

  const handleEditVendor = (item: TAdminVendorListResponseData) => {
    setEditVendorId(item.id);
    setEditName(item.name || "");
    setEditStoreName(item.name || ""); // Assuming "name" is also seller name
    setEditEmail(item.email || "");
    setEditPhoneNumber(item.phoneNumber || "");
    setEditAddress(item.address || "");
    setEditPhoto(item.photo || "");
    setEditStatus(item.status || "");
  };

  const handleUpdateVendor = () => {
    if (!editVendorId) return;

    const payload = {
      listId: editVendorId,
      payload: {
        storeName: editStoreName,
        fullName: editName,
       email: editEmail,
        phoneNumber: editPhoneNumber,
        address: editAddress,
        photo: editPhoto,
        status: editStatus,
      },
    };

    onUpdateVendorCustomerList(payload);
  };

  return (
    <Table
      headerStyles={{
        Id: "min-w-[25rem] 2xl:min-w-[8vw]",
        "Store Name": "min-w-[15rem] 2xl:min-w-[15vw]",
        Email: "min-w-[10rem] 2xl:min-w-[10vw]",
        Mobile: "min-w-[10rem] 2xl:min-w-[10vw]",
        Created: "min-w-[10rem] 2xl:min-w-[10vw]",
        Status: "min-w-[10rem] 2xl:min-w-[10vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        "Id",
        "Store Name",
        "Email",
        "Mobile",
        "Created",
        "Status",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        const isEditing = editVendorId === item.id;

        switch (header) {
          case "Id":
            return item.id;

          case "Store Name":
            return isEditing ? (
              <input
                type="text"
                value={editStoreName}
                onChange={(e) => setEditStoreName(e.target.value)}
                className="border p-1 w-full rounded"
              />
            ) : (
              item.storeName
            );

          case "Email":
            return isEditing ? (
              <input
                type="text"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="border p-1 w-full rounded"
              />
            ) : (
              item.email
            );

          case "Mobile":
            return isEditing ? (
              <input
                type="text"
                value={editPhoneNumber}
                onChange={(e) => setEditPhoneNumber(e.target.value)}
                className="border p-1 w-full rounded"
              />
            ) : (
              item.phoneNumber
            );

          case "Created":
            return formatDate(item.created_at);

          case "Status":
            return isEditing ? (
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className="border p-1 w-full rounded"
              >
                <option value="IN_STOCK">IN_STOCK</option>
                <option value="OUT_OF_STOCK">OUT_OF_STOCK</option>
              </select>
            ) : (
              <span
                className={
                  item?.status === "IN_STOCK"
                    ? "text-green-500"
                    : item.status === "OUT_OF_STOCK"
                    ? "text-red-500"
                    : ""
                }
              >
                {item.status}
              </span>
            );

          case "Action":
            return (
              <div className="flex justify-around items-center gap-2">
                {isEditing ? (
                  <button onClick={handleUpdateVendor} disabled={isPending}>
                    <FiEdit className="text-blue-500 w-[1.5rem] h-[1.5rem]" />
                  </button>
                ) : (
                  <button onClick={() => handleEditVendor(item)}>
                    <FiEdit className="text-gray-500 w-[1.5rem] h-[1.5rem]" />
                  </button>
                )}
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
