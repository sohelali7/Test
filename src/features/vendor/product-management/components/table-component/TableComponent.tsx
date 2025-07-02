import { Table } from "@/components";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import {
  IProductManagementListResponseData,
  IVendorDeleteProductResponse,
  useAuthStore,
  useDeleteProductsMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { formatDate } from "@/services/apis/helpers";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";
import { MdAdd } from "react-icons/md";
import { useState } from "react";
import { ModalCard } from "@/components";
import { DropdownModalContent } from "../dropdown-Modal-Content";

interface TableProps {
  paginatedProducts: IProductManagementListResponseData[];
  ProductManagementListRefetch: () => void;
  shouldRenderFallback: boolean;
}

export function TableComponent({
  paginatedProducts,
  ProductManagementListRefetch,
  shouldRenderFallback,
}: TableProps) {
  const router = useRouter();
  const { activeSession } = useAuthStore();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState("");

  const handleDeleteProduct = (id: string) => {
    onDeleteProducts(id);
  };

  const handleCancel = () => {
    setIsEditModalOpen(false);
    setSelectedStaff("");
  };

  const handleAssign = () => {
    setIsEditModalOpen(false);
  };
  const handleDeleteSuccessCallback = (data: IVendorDeleteProductResponse) => {
    toast.success(data.message);
    ProductManagementListRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: productDelete, onDeleteProducts } =
    useDeleteProductsMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const roleData = activeSession?.user?.role;
  type UserRole = "admin" | "vendor";

  const handleUpdateForm = (id: string, role: UserRole) => {
    const basePath = role === "admin" ? "admin" : "vendor";
    router.push(`/${basePath}/add-product/${id}`);
  };

  return (
    <>
      <Table
        headerStyles={{
          "Product ID": "min-w-[15rem] 2xl:min-w-[10vw]",
          "Product Name": "min-w-[20rem] 2xl:min-w-[18vw]",
          Category: "min-w-[15rem] 2xl:min-w-[15vw]",
          Quantity: "min-w-[10rem] 2xl:min-w-[10vw]",
          Price: "min-w-[10rem] 2xl:min-w-[15vw]",
          "Delivery Status": "min-w-[15rem] 2xl:min-w-[15vw]",
          Offers: "min-w-[10rem] 2xl:min-w-[10vw]",
          "Date Added": "min-w-[15rem] 2xl:min-w-[15vw]",
          Status: "min-w-[8rem] 2xl:min-w-[8vw]",
          Action: "min-w-[12rem] 2xl:min-w-[12vw]",
        }}
        headers={[
          "Product ID",
          "Product Name",
          "Category",
          "Quantity",
          "Price",
          "Offers",
          "Date Added",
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
            case "Product ID":
              return item?.productId;
            case "Product Name":
              return item?.name;
            case "Category":
              return item?.category?.name;
            case "Quantity":
              return item?.quantity;
            case "Price":
              return item?.price;
            case "Offers":
              return `${item?.discount}%`;
            case "Date Added":
              return formatDate(item?.created_at);
            case "Status":
              return (
                <span
                  className={
                    item?.status === "Delivered"
                      ? "text-green-500"
                      : item?.status === "Cancelled"
                      ? "text-red-500"
                      : "text-yellow-500"
                  }
                >
                  {item?.status}
                </span>
              );
            case "Action":
              return (
                <div className="flex justify-center items-center gap-2">
                  {roleData === "admin" && (
                    <div onClick={() => setIsEditModalOpen(true)}>
                      <MdAdd className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                    </div>
                  )}
                  <div
                    onClick={() =>
                      handleUpdateForm(item?.id, roleData as UserRole)
                    }
                  >
                    <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </div>
                  <button
                    disabled={productDelete}
                    onClick={() => handleDeleteProduct(item?.id)}
                  >
                    <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                  </button>
                </div>
              );
            default:
              return null;
          }
        }}
      />

      {roleData === "admin" && (
        <ModalCard
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Edit Product"
        >
          <DropdownModalContent
            selected={selectedStaff}
            onChange={setSelectedStaff}
            onCancel={handleCancel}
            onConfirm={handleAssign}
          />
        </ModalCard>
      )}
    </>
  );
}
