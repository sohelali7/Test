import { useState } from "react";
import { Button, Table } from "@/components";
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
// ✅ Import your reusable Button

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
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // ✅ Delete API Call Success
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message || "User deleted successfully");
    AdminCustomerListRefetch();
  };

  // ✅ Delete API Call Error
  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  // ✅ API Hook
  const { isPending: productDelete, onDeleteVendorList } =
    useAdminDeleteVendorListMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  // ✅ Confirm Delete
  const confirmDelete = () => {
    if (deleteId) {
      onDeleteVendorList(deleteId);
      setDeleteId(null);
    }
  };

  // ✅ Cancel Delete
  const cancelDelete = () => {
    setDeleteId(null);
  };

  const handleDeleteProduct = (id: string) => {
    setDeleteId(id); // Open confirmation modal
  };

  const handleUpdateForm = (id: string) => {
    route.push(`/admin/add-user/${id}`);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    ID: "id",
    "Full Name": "fullName",
    Email: "email",
    Mobile: "phoneNumber",
    Created: "created_at",
    Status: "status",
  };

  return (
    <>
      <Table
        columnKeyMap={columnKeyMap}
        variant="short"
        headerStyles={{
          Id: "min-w-[25rem] 2xl:min-w-[8vw]",
          "Full Name": "min-w-[15rem] 2xl:min-w-[8vw]",
          Email: "min-w-[10rem] 2xl:min-w-[10vw]",
          Mobile: "min-w-[12rem]",
          Created: "min-w-[8rem]",
          Status: "min-w-[8rem]",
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

      {/* ✅ Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 2xl:py-[2vw]">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[20rem] md:w-[30rem] 2xl:w-[30vw] 2xl:h-[8vw] text-center">
            <h2 className="text-[1rem] 2xl:text-[1.1vw] font-semibold mb-4">
              Are you sure you want to delete this user?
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
