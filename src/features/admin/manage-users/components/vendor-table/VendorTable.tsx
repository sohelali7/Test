"use client";

// import { useState } from "react";
import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteProductResponse,
  TAdminVendorListResponseData,
  useAdminDeleteVendorListMutation,
  // useUpdateVendorCustomerListMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { formatDate } from "@/services/apis/helpers";
import { useRouter } from "next/navigation";

interface TableProps {
  paginatedProducts: TAdminVendorListResponseData[];
  AdminVendorListRefetch: () => void;
  shouldRenderFallback: boolean;
}

export function VendorTable({
  paginatedProducts,
  AdminVendorListRefetch,
  shouldRenderFallback,
}: TableProps) {
  const route = useRouter();
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message || "Vendor delete successfully");
    AdminVendorListRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const handleUpdateForm = (id: string) => {
    route.push(`/admin/add-user/${id}`);
  };

  const { isPending: productDelete, onDeleteVendorList } =
    useAdminDeleteVendorListMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const handleDeleteProduct = (id: string) => {
    onDeleteVendorList(id);
  };
  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Id": "id",
    "Store Name": "storeName",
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
        Id: "min-w-[10rem] 2xl:min-w-[8vw]",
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
      sortable={[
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
        if (shouldRenderFallback) {
          return (
            <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
          );
        }
        switch (header) {
          case "Id":
            return item.userId;

          case "Full Name":
            return item?.name;

          case "Store Name":
            return item.storeName;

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
              <div className="flex justify-around items-center">
                <button onClick={() => handleUpdateForm(item.id)}>
                  <FiEdit className="cursor-pointer text-gray-500 w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>
                <button
                  disabled={productDelete}
                  onClick={() => handleDeleteProduct(item.id)}
                >
                  <MdDeleteOutline className="text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.7vw] 2xl:h-[1.7vw]" />
                </button>
              </div>
            );
        }
      }}
    />
  );
}
