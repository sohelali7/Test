import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md";
import {
  IDeleteProductResponse,
  TVendorOrderListResponseData,
  useDeleteOrderMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { formatDate } from "@/services/apis/helpers";
import { IoEyeOutline } from "react-icons/io5";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: TVendorOrderListResponseData[];
  RefetchGetOrder: () => void;
  shouldRenderOrderFallback: boolean;
}

export function OrderTable({
  paginatedProducts,
  RefetchGetOrder,
  shouldRenderOrderFallback,
}: TableProps) {
  const router = useRouter();

  const handleDeleteProduct = (id: string) => {
    onDeleteOrder(id);
  };
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    RefetchGetOrder();
    toast.success(data.message);
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: productDelete, onDeleteOrder } = useDeleteOrderMutation({
    onSuccessCallback: handleDeleteSuccessCallback,
    onErrorCallback: handleDeleteErrorCallback,
  });
  const handleNavigate = (id: string) => {
    router.push(`/admin/orders/${id}`);
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Order i'd": "orderNumber",

    "Order Date": "created_at",
    "Delivery Status": "orderStatus",
    Total: "totalAmount",
    "Payment Status": "paymentStatus",
  };

  const customSortHandlers: Record<
    string,
    (
      a: (typeof paginatedProducts)[number],
      b: (typeof paginatedProducts)[number]
    ) => number
  > = {
    Customer: (a, b) =>
      (a.customerId?.name || "").localeCompare(b.customerId?.name || ""),

    Products: (a, b) =>
      (a.orderItems?.[0]?.productId?.name || "").localeCompare(
        b.orderItems?.[0]?.productId?.name || ""
      ),

    Quantity: (a, b) =>
      Number(a.orderItems?.[0]?.quantity || 0) -
      Number(b.orderItems?.[0]?.quantity || 0),
  };

  return (
    <Table
      columnKeyMap={columnKeyMap}
      customSortHandlers={customSortHandlers}
      variant="short"
      headerStyles={{
        "Order i'd": "min-w-[8rem] 2xl:min-w-[8vw]",
        Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
        Products: "min-w-[15rem] 2xl:min-w-[15vw]",
        Quantity: "min-w-[15rem] 2xl:min-w-[10vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Delivery Status": "min-w-[15rem] 2xl:min-w-[15vw]",
        Total: "min-w-[10rem] 2xl:min-w-[10vw]",
        "Payment Status": "min-w-[15rem] 2xl:min-w-[15vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        "Order i'd",
        "Customer",
        "Products",
        "Quantity",
        "Order Date",
        "Delivery Status",
        "Total",
        "Payment Status",
        "Action",
      ]}
      sortable={[
        "Order i'd",
        "Customer",
        "Products",
        "Quantity",
        "Order Date",
        "Delivery Status",
        "Total",
        "Payment Status",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        if (shouldRenderOrderFallback) {
          return (
            <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
          );
        }
        switch (header) {
          case "Order i'd":
            return item.orderNumber;
          case "Customer":
            return item?.customerId?.name;
          case "Products":
            return item?.orderItems[0]?.productId?.name;
          case "Quantity":
            return item.orderItems[0]?.quantity;
          case "Order Date":
            return formatDate(item.created_at);
          case "Delivery Status":
            return (
              <span
                className={
                  item.orderStatus === "PENDING"
                    ? "text-lightOrange"
                    : item.orderStatus === "PROCESSING"
                    ? "text-darkGreen"
                    : item.orderStatus === "ON_THE_WAY"
                    ? "text-blue-500"
                    : item.orderStatus === "COMPLETED"
                    ? "text-bgDelivered"
                    : "text-gray-500"
                }
              >
                {item.orderStatus}
              </span>
            );
          case "Total":
            return item.totalAmount != null
              ? `AED ${item.totalAmount}`
              : "Null";
          case "Payment Status":
            return (
              <span
                className={
                  item.paymentStatus === "Paid"
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {item.paymentStatus}
              </span>
            );
          case "Action":
            return (
              <div className="flex justify-center items-center gap-2">
                <div
                  className=" flex justify-center cursor-pointer text-gray-500"
                  onClick={() => handleNavigate(item.id)}
                >
                  <IoEyeOutline className=" flex justify-center cursor-pointer text-gray-500 w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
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
  );
}
