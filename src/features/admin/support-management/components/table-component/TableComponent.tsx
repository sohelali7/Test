import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteProductResponse,
  TVendorInventoryResponseData,
  useDeleteInventoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
// import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { IoEyeOutline } from "react-icons/io5";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: TVendorInventoryResponseData[];
  VendorInventoryRefetch: () => void;
  shouldRenderFallback: boolean;
}

export function TableComponent({
  paginatedProducts,
  VendorInventoryRefetch,
  shouldRenderFallback,
}: TableProps) {
  // const route = useRouter();

  const handleDeleteProduct = (id: string) => {
    onDeleteInventory(id);
  };
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message);
    VendorInventoryRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: productDelete, onDeleteInventory } =
    useDeleteInventoryMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });
  // const handleUpdateForm = (id: string) => {
  //   route.push(`/admin/add-inventory/${id}`);
  // };

  return (
    <Table
      headerStyles={{
        "User ID": "min-w-[8rem] 2xl:min-w-[8vw]",
        "Full Name": "min-w-[15rem] 2xl:min-w-[15vw]",
        Email: "min-w-[10rem] 2xl:min-w-[10vw]",
        Mobile: "min-w-[10rem] 2xl:min-w-[10vw]",
        Subject: "min-w-[10rem] 2xl:min-w-[10vw]",
        Message: "min-w-[10rem] 2xl:min-w-[10vw]",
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
      data={paginatedProducts}
      renderCell={(item, header) => {
        if (shouldRenderFallback) {
            return (
              <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
            );
          }
        switch (header) {
          case "User ID":
            return item.id;
          case "Full Name":
            return item.productName;
          case "Email":
            return item.category?.name;
          case "Mobile":
            return item.stockQuantity;
          case "Subject":
            return `AED ${(+item.unitPrice || 0).toFixed(2)}`;
          case "Message":
            return `AED ${(+item.totalValue || 0).toFixed(2)}`;
          case "User Type":
            // If supplier is an object, extract the name or stringify it
            return typeof item.supplier === "object"
              ? item.supplier || "-"
              : item.supplier;
          case "Status":
            return (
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
              <div className="flex justify-around items-center">
                <div className=" flex justify-center cursor-pointer text-gray-500">
                  <IoEyeOutline className=" flex justify-center cursor-pointer text-gray-500 w-[1.3rem] h-[1.3rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
                </div>
                <button>
                  <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>

                <button
                  disabled={productDelete}
                  onClick={() => handleDeleteProduct(item?.id)}
                >
                  <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>
              </div>
            );
        }
      }}
    />
  );
}
