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
    <Table
      columnKeyMap={columnKeyMap}
      variant="short"
      headerStyles={{
        "Product ID": "min-w-[8rem] 2xl:min-w-[8vw]",
        "Product Name": "min-w-[15rem] 2xl:min-w-[15vw]",
        Category: "min-w-[10rem] 2xl:min-w-[10vw]",
        Quantity: "min-w-[10rem] 2xl:min-w-[10vw]",
        "Unit Price": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Total Value": "min-w-[10rem] 2xl:min-w-[10vw]",
        Supplier: "min-w-[10rem] 2xl:min-w-[10vw]",
        Status: "min-w-[10rem] 2xl:min-w-[10vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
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
              <div className="flex justify-center items-center gap-2">
                <button onClick={() => handleUpdateForm(item?.id)}>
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
