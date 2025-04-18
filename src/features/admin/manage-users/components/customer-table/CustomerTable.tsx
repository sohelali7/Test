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
// import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { formatDate } from "@/services/apis/helpers";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: TAdminVendorListResponseData[];
  AdminCustomerListRefetch: () => void;
}

export function CustomerTable({
  paginatedProducts,
  AdminCustomerListRefetch,
}: TableProps) {
  // const route = useRouter();

  const [editCustomerId, setEditCustomerId] = useState<string | null>(null);
  const [editFullName, setEditFullName] = useState<string>("");

  const [editEmail, setEditEmail] = useState<string>("");
  const [editPhoneNumber, setEditPhoneNumber] = useState<string>("");

  const [editPhoto, setEditPhoto] = useState<string>("");
  const [editStatus, setEditStatus] = useState<string>("");

  const resetEditFields = () => {
    setEditFullName("");

    setEditEmail("");
    setEditPhoneNumber("");

    setEditPhoto("");
    setEditStatus("");
  };

  const handleEditCustomer = (item: TAdminVendorListResponseData) => {
    setEditCustomerId(item.id);
    setEditFullName(item.name || "");

    setEditEmail(item.email || "");
    setEditPhoneNumber(item.phoneNumber || "");

    setEditPhoto(item.photo || "");
    setEditStatus(item.status || "");
  };

  const handleUpdateSuccessCallback = () => {
    toast.success("Vendor updated successfully");
    resetEditFields();
    setEditCustomerId(null);
    AdminCustomerListRefetch();
  };

  const handleUpdateErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message);
    AdminCustomerListRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: productDelete, onDeleteVendorList } =
    useAdminDeleteVendorListMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const { isPending: isUpdating, onUpdateVendorCustomerList } =
    useUpdateVendorCustomerListMutation({
      onSuccessCallback: handleUpdateSuccessCallback,
      onErrorCallback: handleUpdateErrorCallback,
    });

  const handleDeleteProduct = (id: string) => {
    onDeleteVendorList(id);
  };

  const handleUpdateVendor = () => {
    if (!editCustomerId) return;

    const payload = {
      listId: editCustomerId,
      payload: {
        fullName: editFullName,
        email: editEmail,
        phoneNumber: editPhoneNumber,
        photo: editPhoto,
        status: editStatus,
      },
    };
    onUpdateVendorCustomerList(payload);
  };

  // const handleUpdateForm = (id: string) => {
  //   route.push(`/vendor/add-inventory/${id}`);
  // };

  return (
    <Table
      headerStyles={{
        Id: "min-w-[25rem] 2xl:min-w-[8vw]",
        "Full Name": "min-w-[25rem] 2xl:min-w-[8vw]",
        Email: "min-w-[10rem] 2xl:min-w-[10vw]",
        Mobile: "min-w-[10rem]",
        Created: "min-w-[10rem]",
        Status: "min-w-[10rem]",
        Action: "min-w-[8rem]",
      }}
      headers={[
        "ID",
        "Full Name",
        "Email",
        "Mobile",
        "Created",
        "Status",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        const isEditing = editCustomerId === item.id;

        switch (header) {
          case "ID":
            return item.id;

          case "Full Name":
            return isEditing ? (
              <input
                value={editFullName}
                onChange={(e) => setEditFullName(e.target.value)}
              />
            ) : (
              item.fullName
            );

          case "Email":
            return isEditing ? (
              <input
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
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
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            ) : (
              <span
                className={
                  item.status === "IN_STOCK"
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
                  <button
                    onClick={handleUpdateVendor}
                    disabled={isUpdating}
                    className="text-blue-600"
                  >
                    Save
                  </button>
                ) : (
                  <button onClick={() => handleEditCustomer(item)}>
                    <FiEdit className="cursor-pointer text-gray-500 w-6 h-6" />
                  </button>
                )}
                <button
                  onClick={() => handleDeleteProduct(item.id)}
                  disabled={productDelete}
                >
                  <MdDeleteOutline className="cursor-pointer text-gray-500 w-6 h-6" />
                </button>
              </div>
            );
        }
      }}
    />
  );
}
