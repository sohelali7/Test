// Import custom Table component and required dependencies
import { Table } from "@/components";
import { TMyBookingListResponseData } from "@/services"; // Type for booking list data
import { formatDate } from "@/services/apis/helpers";
import { useRouter } from "next/navigation"; // For client-side navigation
import { IoEyeOutline } from "react-icons/io5"; // Eye icon for view action

// Define props interface for the component
interface TableProps {
  myBookingListProducts: TMyBookingListResponseData[]; // Data to show
  MyBookingRefetch: () => void;
  shouldRenderFallback: boolean; // Refetch function (though not used here)
}

/**
 * TableComponent - Displays a table of bookings with columns like Order ID, Customer, etc.
 */
export function TableComponent({
  myBookingListProducts,
  shouldRenderFallback,
}: TableProps) {
  const route = useRouter(); // Next.js router

  // Handle navigation to booking details page when eye icon is clicked
  const handleNavigate = (id: string) => {
    route.push(`/admin/booking/${id}`);
  };

  const columnKeyMap: Record<string, keyof (typeof myBookingListProducts)[0]> =
    {
      "Order i'd": "orderId",
      Customer: "customerName",
      Service: "serviceName",
      "Order Date": "orderDate",
      Status: "status",
      Total: "totalAmount",
    };

  return (
    <Table
      columnKeyMap={columnKeyMap}
      variant="short"
      // Customize min-width for each column for responsiveness
      headerStyles={{
        "Order i'd": "min-w-[12rem] 2xl:min-w-[8vw]",
        Customer: "min-w-[15rem] 2xl:min-w-[15vw]",
        Service: "min-w-[15rem] 2xl:min-w-[15vw]",
        "Order Date": "min-w-[10rem] 2xl:min-w-[10vw]",
        Status: "min-w-[8rem] 2xl:min-w-[8vw]",
        Total: "min-w-[8rem] 2xl:min-w-[8vw]",
        Action: "min-w-[5rem] 2xl:min-w-[5vw]",
      }}
      // Table headers
      headers={[
        "Order i'd",
        "Customer",
        "Service",
        "Order Date",
        "Status",
        "Total",
        "Action",
      ]}
      sortable={[
        "Order i'd",
        "Customer",
        "Service",
        "Order Date",
        "Status",
        "Total",
        "Action",
      ]}
      // Data passed to table
      data={myBookingListProducts}
      // Render cell content based on column
      renderCell={(item, header) => {
        // Show loading or fallback message
        if (shouldRenderFallback) {
          return (
            <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />
          );
        }
        switch (header) {
          case "Order i'd":
            return item?.orderId;
          case "Customer":
            return item?.customerName;
          case "Service":
            return item?.serviceName;
          case "Order Date":
            return formatDate(item?.orderDate);
          case "Status":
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
                    ? "text-limeGreen"
                    : "text-gray-500"
                }`}
              >
                {item?.orderBookStatus}
              </span>
            );
          case "Total":
            return item?.totalAmount;
          case "Action":
            return (
              <div className="flex justify-center items-center">
                <IoEyeOutline
                  className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem]
                 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                  onClick={() => handleNavigate(item.id)} // Go to details page
                />
              </div>
            );

          default:
            return null;
        }
      }}
    />
  );
}
