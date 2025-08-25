import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  IDeleteProductResponse,
  TVendorInventoryResponseData,
  useDeleteInventoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useState } from "react";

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
  const route = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDeleteProduct = (id: string) => {
    setDeleteId(id); 
  };

  const confirmDelete = () => {
    if (deleteId) {
      onDeleteInventory(deleteId);
      setDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setDeleteId(null);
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

  const handleUpdateForm = (id: string) => {
    route.push(`/admin/add-inventory/${id}`);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Product ID": "id",
    "Product Name": "productName",
    Category: "category",
    Quantity: "stockQuantity",
    "Unit Price": "unitPrice",
    "Total Value": "totalValue",
    Supplier: "supplier",
    Status: "status",
  };

  return (
    <div>
      <Table
        columnKeyMap={columnKeyMap}
        variant="short"
        headerStyles={{
          "Product ID": "min-w-[8rem] 2xl:min-w-[8vw]",
          "Product Name": "min-w-[10rem] 2xl:min-w-[15vw]",
          Category: "min-w-[5rem] 2xl:min-w-[10vw]",
          Quantity: "min-w-[8rem] 2xl:min-w-[10vw]",
          "Unit Price": "min-w-[10rem] 2xl:min-w-[10vw]",
          "Total Value": "min-w-[10rem] 2xl:min-w-[10vw]",
          Supplier: "min-w-[8rem] 2xl:min-w-[10vw]",
          Status: "min-w-[5rem] 2xl:min-w-[10vw]",
          Action: "min-w-[7rem] 2xl:min-w-[10vw]",
        }}
        headers={[
          "Product ID",
          "Product Name",
          "Category",
          "Quantity",
          "Unit Price",
          "Total Value",
          "Supplier",
          "Status",
          "Action",
        ]}
        sortable={[
          "Product ID",
          "Product Name",
          "Category",
          "Quantity",
          "Unit Price",
          "Total Value",
          "Supplier",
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
              return item.productId;
            case "Product Name":
              return item.productName;
            case "Category":
              return item.category?.name;
            case "Quantity":
              return item.stockQuantity;
            case "Unit Price":
              return `AED ${(+item.unitPrice || 0).toFixed(2)}`;
            case "Total Value":
              return `AED ${(+item.totalValue || 0).toFixed(2)}`;
            case "Supplier":
              return typeof item.supplier === "object"
                ? item.supplier || "-"
                : item.supplier;
            case "Status":
              return (
                <span
                  className={
                    item?.status === "IN_STOCK"
                      ? "text-darkGreen"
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
                <div className="flex justify-center items-center gap-4">
                  <button onClick={() => handleUpdateForm(item?.id)}>
                    <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
                  </button>

                  <button
                    disabled={productDelete}
                    onClick={() => handleDeleteProduct(item?.id)}
                  >
                    <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
                  </button>
                </div>
              );
          }
        }}
      />

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[90%] max-w-md text-center">
            <h2 className="text-[1rem] 2xl:text-[1vw] font-semibold mb-4">
              Are you sure you want to delete this inventory?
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
    </div>
  );
}
