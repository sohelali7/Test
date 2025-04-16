import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import {
  IDeleteProductResponse,
  TMyBookingListResponseData,
  useDeleteInventoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { IoEyeOutline } from "react-icons/io5";
import { formatDate } from "@/services/apis/helpers";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: TMyBookingListResponseData[];
  AdminCustomerListRefetch: () => void;
}

export function BookingTable({
  paginatedProducts,
  AdminCustomerListRefetch,
}: TableProps) {
  const route = useRouter();

  const handleDeleteProduct = (id: string) => {
    onDeleteInventory(id);
  };
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message);
    AdminCustomerListRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: productDelete, onDeleteInventory } =
    useDeleteInventoryMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  const handleNavigate = (id: string) => {
    route.push(`/admin/add-inventory/${id}`);
  };

  return (
    <Table
      headerStyles={{
        "Order Id": "min-w-[12rem] 2xl:min-w-[8vw]",
        Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
        Service: "min-w-[15rem] 2xl:min-w-[15vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[10vw]",
        Status: "min-w-[8rem] 2xl:min-w-[8vw]",
        Total: "min-w-[8rem] 2xl:min-w-[8vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        "Order Id",
        "Customer",
        "Service",
        "Order Date",
        "Status",
        "Total",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        console.log(item?.serviceName);
        switch (header) {
          case "Order Id":
            return item?.id;
          case "Customer":
            return item?.customerName;
          case "Service":
            return item?.serviceName;
          case "Order Date":
            return formatDate(item?.orderDate);
          case "Status":
            return (
              <span
                className={
                  item?.status === "Accepted"
                    ? "text-green-500"
                    : item?.status === "Rejected"
                    ? "text-red-500"
                    : "text-yellow-500"
                }
              >
                {item?.status}
              </span>
            );
          case "Total":
            return item?.totalAmount;
          case "Action":
            return (
              <div className="flex justify-around items-center">
                <IoEyeOutline
                  className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] "
                  onClick={() => handleNavigate(item.id)}
                />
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
