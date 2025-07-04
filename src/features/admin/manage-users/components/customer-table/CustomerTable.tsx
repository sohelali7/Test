// import { useState } from "react";
import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteProductResponse,
  TAdminVendorListResponseData,
  useAdminDeleteVendorListMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { formatDate } from "@/services/apis/helpers";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: TAdminVendorListResponseData[];
  shouldRenderFallback: boolean;
  AdminCustomerListRefetch: () => void;
}

export function CustomerTable({
  paginatedProducts,
  AdminCustomerListRefetch,
  shouldRenderFallback,
}: TableProps) {
  const route = useRouter();

  // const [editCustomerId, setEditCustomerId] = useState<string | null>(null);
  // const [editFullName, setEditFullName] = useState<string>("");

  // const [editEmail, setEditEmail] = useState<string>("");
  // const [editPhoneNumber, setEditPhoneNumber] = useState<string>("");

  // const [editPhoto, setEditPhoto] = useState<string>("");
  // const [editStatus, setEditStatus] = useState<string>("");

  // const resetEditFields = () => {
  //   setEditFullName("");

  //   setEditEmail("");
  //   setEditPhoneNumber("");

  //   setEditPhoto("");
  //   setEditStatus("");
  // };

  // const handleEditCustomer = (item: TAdminVendorListResponseData) => {
  //   setEditCustomerId(item.id);
  //   setEditFullName(item.name || "");

  //   setEditEmail(item.email || "");
  //   setEditPhoneNumber(item.phoneNumber || "");

  //   setEditPhoto(item.photo || "");
  //   setEditStatus(item.status || "");
  // };

  // const handleUpdateSuccessCallback = () => {
  //   toast.success("Vendor updated successfully");
  //   resetEditFields();
  //   setEditCustomerId(null);
  //   AdminCustomerListRefetch();
  // };

  // const handleUpdateErrorCallback = (error: IApiError) => {
  //   toast.error(error.message);
  // };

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

  // const { isPending: isUpdating, onUpdateVendorCustomerList } =
  //   useUpdateVendorCustomerListMutation({
  //     onSuccessCallback: handleUpdateSuccessCallback,
  //     onErrorCallback: handleUpdateErrorCallback,
  //   });

  const handleDeleteProduct = (id: string) => {
    onDeleteVendorList(id);
  };

  // const handleUpdateVendor = () => {
  //   if (!editCustomerId) return;

  //   const payload = {
  //     listId: editCustomerId,
  //     payload: {
  //       fullName: editFullName,
  //       email: editEmail,
  //       phoneNumber: editPhoneNumber,
  //       photo: editPhoto,
  //       status: editStatus,
  //     },
  //   };
  //   onUpdateVendorCustomerList(payload);
  // };

  const handleUpdateForm = (id: string) => {
    route.push(`/admin/add-user/${id}`);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "ID": "id",
    "Full Name": "fullName",
    "Email": "email",
    "Mobile": "phoneNumber",
    "Created": "created_at",
    "Status": "status",
  };

  return (
    <Table
      columnKeyMap={columnKeyMap}
      variant="short"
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
      sortable={[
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
        if (shouldRenderFallback) {
          return (
            <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
          );
        }
        switch (header) {
          case "ID":
            return item.userId;
          case "Full Name":
            return item?.fullName;
          case "Email":
            return item.email;
          case "Mobile":
            return item.phoneNumber;
          case "Created":
            return formatDate(item.created_at);
          case "Status":
            return (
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
              <div className="flex justify-center items-center gap-2">
                <button onClick={() => handleUpdateForm(item.id)}>
                  <FiEdit className="cursor-pointer text-gray-500 w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
                </button>

                <button
                  onClick={() => handleDeleteProduct(item.id)}
                  disabled={productDelete}
                >
                  <MdDeleteOutline className="cursor-pointer text-gray-500 w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>
              </div>
            );
        }
      }}
    />
  );
}
