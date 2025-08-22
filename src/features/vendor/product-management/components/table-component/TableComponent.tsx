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
import { useState } from "react";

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
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDeleteProduct = (id: string) => {
    setDeleteId(id); // popup open
  };

  const confirmDelete = () => {
    if (deleteId) {
      onDeleteProducts(deleteId);
      setDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setDeleteId(null);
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

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Product ID": "id",
    "Product Name": "name",
    Category: "category",
    Quantity: "quantity",
    Price: "price",
    Offers: "discount",
    "Date Added": "created_at",
    Status: "status",
  };

  return (
    <>
      <Table
        columnKeyMap={columnKeyMap}
        variant="short"
        headerStyles={{
          "Product ID": "min-w-[8rem] 2xl:min-w-[8vw]",
          "Product Name": "min-w-[10rem] 2xl:min-w-[18vw]",
          Category: "min-w-[10rem] 2xl:min-w-[15vw]",
          Quantity: "min-w-[5rem] 2xl:min-w-[10vw]",
          Price: "min-w-[10rem] 2xl:min-w-[15vw]",
          "Delivery Status": "min-w-[10rem] 2xl:min-w-[15vw]",
          Offers: "min-w-[5rem] 2xl:min-w-[10vw]",
          "Date Added": "min-w-[12rem] 2xl:min-w-[15vw]",
          Status: "min-w-[5rem] 2xl:min-w-[8vw]",
          Action: "min-w-[10rem] 2xl:min-w-[8vw]",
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
        sortable={[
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
                    item?.status === "Active"
                      ? "text-green-500"
                      : item?.status === "inActive"
                      ? "text-red-500"
                      : "text-yellow-500"
                  }
                >
                  {item.status}
                </span>
              );
            case "Action":
              return (
                <div className="flex justify-center items-center gap-2">
                  <button
                    onClick={() =>
                      handleUpdateForm(item?.id, roleData as UserRole)
                    }
                  >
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
            default:
              return null;
          }
        }}
      />

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[90%] max-w-md text-center">
            <h2 className="text-[1rem] 2xl:text-[1vw] font-semibold mb-4">
              Are you sure you want to delete this product?
            </h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-gray-300 text-white rounded-lg hover:bg-purple-500"
              >
                Confirm
              </button>
              <button
                onClick={cancelDelete}
                className="px-4 py-2 bg-gray-300 text-white rounded-lg hover:bg-purple-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
