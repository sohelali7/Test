import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";

import {
  IDeleteSupportResponse,
  TSupportResponseData,
  useDeleteAdminSupportMutation,
} from "@/services";
import { IApiError } from "@/utils";
// import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { IoEyeOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: TSupportResponseData[];
  supportRefetch: () => void;
  shouldRenderFallback: boolean;
}

export function TableComponent({
  paginatedProducts,
  supportRefetch,
  shouldRenderFallback,
}: TableProps) {
  const route = useRouter();

  const handleDeleteProduct = (id: string) => {
    onDeleteSupport(id);
  };

  const handleDeleteSuccessCallback = (data: IDeleteSupportResponse) => {
    toast.success(data.message);
    supportRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: supportDelete, onDeleteSupport } =
    useDeleteAdminSupportMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const handleSupportView = (id: string) => {
    route.push(`/admin/admin-support/${id}`);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "User ID": "id",
    "Full Name": "fullName",
    Email: "email",
    Mobile: "mobile",
    Subject: "subject",
    Message: "message",
    Status: "status",
  };

  if (!shouldRenderFallback && paginatedProducts.length === 0) {
    return (
      <div className="flex justify-center items-center py-6 text-gray-500 text-lg 2xl:text-[1.1vw] font-medium">
        No data found
      </div>
    );
  }

  return (
    <Table
      columnKeyMap={columnKeyMap}
      variant="short"
      headerStyles={{
        "User ID": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Full Name": "min-w-[15rem] 2xl:min-w-[15vw]",
        Email: "min-w-[10rem] 2xl:min-w-[10vw]",
        Mobile: "min-w-[10rem] 2xl:min-w-[10vw]",
        Subject: "min-w-[10rem] 2xl:min-w-[10vw]",
        Message: "min-w-[15rem] 2xl:min-w-[15vw]",
        "User Type": "min-w-[10rem] 2xl:min-w-[10vw]",
        Status: "min-w-[10rem] 2xl:min-w-[10vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        "User ID",
        "Full Name",
        "Email",
        "Mobile",
        "Subject",
        "Message",
        "User Type",
        "Status",
        "Action",
      ]}
      sortable={[
        "User ID",
        "Full Name",
        "Email",
        "Mobile",
        "Subject",
        "Message",
        "User Type",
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
          case "User ID":
            return item.supportId;
          case "Full Name":
            return item.fullName;
          case "Email":
            return item.email;
          case "Mobile":
            return item.mobile;
          case "Subject":
            return item.subject;
          case "Message":
            return item.message;
          case "User Type":
            return (
              <span
                className={
                  item?.userType === "Customer"
                    ? "text-darkGreen"
                    : item?.userType === "Vendor"
                    ? "text-freshLightPurple"
                    : "text-gray-400"
                }
              >
                {item?.userType}
              </span>
            );

          case "Status":
            return (
              <span
                className={
                  item?.status === "Approved"
                    ? "text-limeGreen"
                    : item?.status === "Rejected"
                    ? "text-darkRed"
                    : item?.status === "Pending"
                    ? "text-yellow-500"
                    : "text-gray-400 "
                }
              >
                {item?.status}
              </span>
            );
          case "Action":
            return (
              <div className="flex justify-around items-center">
                <div
                  className=" flex justify-center cursor-pointer text-gray-500"
                  onClick={() => handleSupportView(item?.id)}
                >
                  <IoEyeOutline className=" flex justify-center cursor-pointer text-gray-500 w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </div>
                {/* <button>
                   <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button> */}
                <button
                  disabled={supportDelete}
                  onClick={() => handleDeleteProduct(item?.id)}
                >
                  <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.7vw] 2xl:h-[1.7vw]" />
                </button>
              </div>
            );
        }
      }}
    />
  );
}
