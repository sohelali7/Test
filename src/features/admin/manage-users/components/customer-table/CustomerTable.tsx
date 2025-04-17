import { Table } from "@/components";
// import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import {
  // IDeleteProductResponse,
  TAdminCustomerListResponseData,

  // useDeleteInventoryMutation,
} from "@/services";
// import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
// import { toast } from "react-toastify";
import { formatDate } from "@/services/apis/helpers";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: TAdminCustomerListResponseData[];
  AdminCustomerListRefetch: () => void;
}

export function CustomerTable({
  paginatedProducts,
}: // AdminCustomerListRefetch,
TableProps) {
  const route = useRouter();

  // const handleDeleteProduct = (id: string) => {
  //   onDeleteInventory(id);
  // };
  // const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
  //   toast.success(data.message);
  //   AdminCustomerListRefetch();
  // };

  // const handleDeleteErrorCallback = (error: IApiError) => {
  //   toast.error(error.message);
  // };

  // const { isPending: productDelete, onDeleteInventory } =
  //   useDeleteInventoryMutation({
  //     onSuccessCallback: handleDeleteSuccessCallback,
  //     onErrorCallback: handleDeleteErrorCallback,
  //   });
  const handleUpdateForm = (id: string) => {
    route.push(`/vendor/add-inventory/${id}`);
  };

  return (
    <Table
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
      data={paginatedProducts}
      renderCell={(item, header) => {
        switch (header) {
          case "ID":
            return item.id;
          case "Customer":
            return item.name;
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
                <button onClick={() => handleUpdateForm(item?.id)}>
                  <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>

                {/* <button
                  disabled={productDelete}
                  onClick={() => handleDeleteProduct(item?.id)}
                >
                  <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button> */}
              </div>
            );
        }
      }}
    />
  );
}
