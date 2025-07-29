import { Table } from "@/components";
import { WhiteSuccessIcon } from "@/features/icons";
import {
  TMyBookingListResponseData,
  useUpdateBookingStatusMutation,
} from "@/services";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoEyeOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { toast } from "react-toastify";

/**
 * Interface defining the props for the TableComponent.
 * @property {TMyBookingListResponseData[]} myBookingListProducts - The list of products to be displayed in the table.
 */

interface TableProps {
  myBookingListProducts: TMyBookingListResponseData[];
  MyBookingRefetch: () => void;
  shouldRenderFallback: boolean;
}

/**
 * TableComponent - A reusable table component for displaying product details.
 *
 * @param {TableProps} props - The properties object.
 * @returns {JSX.Element} - The table component displaying product data.
 */
export function TableComponent({
  myBookingListProducts,
  MyBookingRefetch,
  shouldRenderFallback,
}: TableProps) {
  const route = useRouter(); // Hook for navigation

  const { onUpdateBookingStatus, isPending } = useUpdateBookingStatusMutation({
    onSuccessCallback: (response) => {
      // Show toast with response message
      toast.success(response?.message);
      MyBookingRefetch(); // Refresh table data after status update
    },
    onErrorCallback: (err) => {
      toast.error(err?.message);
    },
  });
  console.log("myBookingListProducts", myBookingListProducts);
  const handleNavigate = (id: string) => {
    route.push(`/vendor/booking/${id}`);
  };

  const columnKeyMap: Record<string, keyof (typeof myBookingListProducts)[0]> =
    {
      "Order Id": "orderId",
      Customer: "customerName",
      Service: "serviceName",
      "Order Date": "orderDate",
       "Booking Status":"orderBookStatus",
      Status: "status",
      Total: "totalAmount",
    };
  return (
    <>
      <Table
        columnKeyMap={columnKeyMap}
        variant="short"
        headerStyles={{
          "Order ID": "min-w-[12rem] 2xl:min-w-[8vw]",
          Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
          Service: "min-w-[15rem] 2xl:min-w-[15vw]",
          "Order Date": "min-w-[10rem] 2xl:min-w-[10vw]",
          "Booking Status": "min-w-[10rem] 2xl:min-w-[10vw]",

          Total: "min-w-[8rem] 2xl:min-w-[8vw]",
          Status: "min-w-[8rem] 2xl:min-w-[8vw]",
          Action: "min-w-[10rem] 2xl:min-w-[10vw]",
        }}
        headers={[
          "Order ID",
          "Customer",
          "Service",
          "Order Date",
          "Booking Status",
          "Total",
          "Status",
          "Action",
        ]}
        sortable={[
          "Order Id",
          "Customer",
          "Service",
          "Order Date",
          "Booking Status",
          "Total",
          "Status",
          "Action",
        ]}
        data={myBookingListProducts}
        renderCell={(item, header) => {
          // Show loading or fallback message
          if (shouldRenderFallback) {
            return (
              <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
            );
          }
          switch (header) {
            case "Order ID":
              return (
                <Link
                  href={`/vendor/booking/${item?.id}`}
                  className="text-black"
                >
                  {item?.orderId}
                </Link>
              );
            case "Customer":
              return (
                <Link
                  href={`/vendor/booking/${item?.id}`}
                  className="text-black"
                >
                  {item?.customerName}
                </Link>
              );

            case "Service":
              return (
                <Link
                  href={`/vendor/booking/${item?.id}`}
                  className="text-black"
                >
                  {item?.serviceName}
                </Link>
              );

            case "Order Date":
              return item?.orderDate;
            case "Booking Status":
              return (
                <span
                  className={`font-medium ${
                    item.orderBookStatus === "PENDING"
                      ? "text-lightOrange"
                      : item.orderBookStatus === "PROCESSING"
                      ? "text-limeGreen"
                      : item.orderBookStatus === "ON_THE_WAY"
                      ? "text-blue-500"
                      : item.orderBookStatus === "COMPLETED"
                      ? "text-green-500"
                      : "text-gray-500"
                  }`}
                >
                  {item?.orderBookStatus}
                </span>
              );
            case "Total":
              return `AED ${item?.totalAmount}`;
            case "Status":
              return (
                <span
                  className={
                    item?.status === "Accepted"
                      ? "text-green-500"
                      : item?.status === "Rejected"
                      ? "text-red-500"
                      : item?.status === "Pending"
                      ? "text-yellow-500"
                      : "text-gray-400"
                  }
                >
                  {item?.status}
                </span>
              );
            case "Action":
              return (
                <div className="flex justify-around items-center">
                  <IoEyeOutline
                    className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] "
                    onClick={() => handleNavigate(item.id)}
                  />
                  <button
                    disabled={isPending}
                    onClick={() =>
                      onUpdateBookingStatus({
                        id: item.id,
                        payload: { status: "Rejected" },
                      })
                    }
                    className="bg-white border-2 border-lightRed text-lightRed rounded-full w-8 h-8 2xl:h-[2vw] 2xl:w-[2vw] flex items-center justify-center"
                  >
                    <RxCross2 className="text-lightRed font-bold text-[1.3rem] 2xl:text-[1.5vw]" />
                  </button>

                  <button
                    disabled={isPending}
                    onClick={() =>
                      onUpdateBookingStatus({
                        id: item.id,
                        payload: { status: "Accepted" },
                      })
                    }
                    className="bg-green-500 text-white rounded-full w-8 h-8 2xl:h-[2vw] 2xl:w-[2vw] flex items-center justify-center"
                  >
                    <WhiteSuccessIcon customSize="w-[0.8rem] 2xl:w-[0.8vw]" />
                  </button>
                </div>
              );
            default:
              return null;
          }
        }}
      />
    </>
  );
}
