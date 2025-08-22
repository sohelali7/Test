"use client";

import { Table } from "@/components";
import {
  useAdminNewRegistrationsQuery,
  useAdminUpdateRegistrationStatusMutation,
} from "@/services";
import { RxCross2 } from "react-icons/rx";
import { WhiteSuccessIcon } from "@/features/icons";
import { toast } from "react-toastify";

// DashboardCount component: Displays a table of recent vendor orders
export function Registrations() {
  // Fetching recent orders using a custom hook (RTK Query most likely)
  const {
    isError,
    isLoading,
    data: orderData,
    RefetchRecentOrder,
  } = useAdminNewRegistrationsQuery();

  // Fallback to an empty array if no data is available
  const productData = orderData ?? [];

  // Check if data is missing, still loading, or failed to fetch
  const hasNoData = !productData.length;
  // const shouldRenderFallback = isLoading || isError || hasNoData;

  const { onUpdateRegistrationStatus, isPending } =
    useAdminUpdateRegistrationStatusMutation({
      onSuccessCallback: (response) => {
        // Show toast with response message
        toast.success(response?.message);
        RefetchRecentOrder(); // Refresh table data after status update
      },
      onErrorCallback: (err) => {
        toast.error(err?.message);
      },
    });

  // Show a fallback loading or error message
  if (isLoading) return <p>Loading data...</p>;
  if (isError) return <p className="text-red-500">Error fetching data</p>;
  if (hasNoData) return <p>No registrations found.</p>;

  return (
    <div
      className="bg-white rounded-lg shadow-md p-5 w-full h-[25rem] 2xl:h-[25vw] 
    overflow-hidden md:w-[43rem] xl:w-[42.5rem] 2xl:w-[55.5vw]"
    >
      {/* Header section */}
      <div className="flex md:flex-row flex-col justify-between md:items-center">
        <h2 className="text-[1.2rem] 2xl:text-[1.2vw] font-semibold mb-4">
          New Registrations
        </h2>
      </div>

      {/* Scrollable Table */}
      <div className="h-[20rem] 2xl:h-[19vw] overflow-y-auto pr-2 scroll-smooth">
        <Table
          headerStyles={{
            "i'd": "min-w-[8rem] 2xl:min-w-[8vw]",
            "Seller Name": "min-w-[10rem] 2xl:min-w-[15vw]",
            "Store Name": "min-w-[10rem] 2xl:min-w-[18vw]",
            Email: "min-w-[10rem] 2xl:min-w-[10vw]",
            Action: "min-w-[8rem] 2xl:min-w-[8vw]",
          }}
          headers={["i'd", "Seller Name", "Store Name", "Email", "Action"]}
          data={productData}
          renderCell={(item, header) => {
            switch (header) {
              case "i'd":
                return item.userId;
              case "Seller Name":
                return item?.name
                  ? item.name.charAt(0).toUpperCase() + item.name.slice(1)
                  : "";

              case "Store Name":
                return item.storeName
                  ? item.storeName.charAt(0).toUpperCase() +
                      item.storeName.slice(1)
                  : "";

              case "Email":
                return item.email;
              case "Action":
                return (
                  <div className="flex justify-around items-center">
                    <button
                      disabled={isPending}
                      onClick={() =>
                        onUpdateRegistrationStatus({
                          id: item.id,
                          payload: { status: "inactive" },
                        })
                      }
                      className="bg-lightRed text-white rounded-md w-8 h-8 
                      2xl:h-[2vw] 2xl:w-[2vw] flex items-center justify-center"
                    >
                      <RxCross2 className=" w-[1rem] 2xl:w-[1vw]" />
                    </button>

                    <button
                      disabled={isPending}
                      onClick={() =>
                        onUpdateRegistrationStatus({
                          id: item.id,
                          payload: { status: "active" },
                        })
                      }
                      className="bg-limeGreen text-white rounded-md w-8 
                      h-8 2xl:h-[2vw] 2xl:w-[2vw] flex items-center justify-center"
                    >
                      <WhiteSuccessIcon customSize="w-[1rem] 2xl:w-[1vw] " />
                    </button>
                  </div>
                );
              default:
                return null;
            }
          }}
        />
      </div>
    </div>
  );
}
