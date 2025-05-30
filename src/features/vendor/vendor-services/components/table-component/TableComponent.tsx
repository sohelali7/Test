import { Table } from "@/components";

import { FiEdit } from "react-icons/fi";
import {
  IDeleteProductResponse,
  IVendorServiceListResponseData,
  useDeleteServiceMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { MdDeleteOutline } from "react-icons/md";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: IVendorServiceListResponseData[];
  VendorServiceListRefetch: () => void;
  shouldRenderFallback: boolean;
}

export function TableComponent({
  paginatedProducts,
  VendorServiceListRefetch,
  shouldRenderFallback,
}: TableProps) {
  const router = useRouter();

  const handleDeleteProduct = (id: string) => {
    onDeleteService(id);
  };
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message);
    VendorServiceListRefetch();
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };
  const { isPending, onDeleteService } = useDeleteServiceMutation({
    onSuccessCallback: handleDeleteSuccessCallback,
    onErrorCallback: handleDeleteErrorCallback,
  });

  const handleEditFormNavigate = (id: string) => {
    router.push(`/vendor/add-services/${id}`);
  };

  return (
    <Table
      headerStyles={{
        Service: "min-w-[14rem] 2xl:min-w-[15vw]",
        "Sub Services": "min-w-[14rem] 2xl:min-w-[10vw]",
        Packages: "min-w-[14rem] 2xl:min-w-[10vw]",
        Duration: "min-w-[10rem] 2xl:min-w-[15vw]",
        Status: "min-w-[10rem] 2xl:min-w-[15vw]",
        Cost: "min-w-[10rem] 2xl:min-w-[10vw]",
        Action: "min-w-[10rem] 2xl:min-w-[10vw]",
      }}
      headers={[
        "Service",
        "Sub Services",
        "Packages",
        "Duration",
        "Status",
        "Cost",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        if (shouldRenderFallback) {
          return (
            <p className="text-center py-10">Loading or no data available...</p>
          );
        }
        switch (header) {
          case "Service":
            return (
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <Image
                    src={item?.imageUrl}
                    alt={item?.serviceName}
                    className="w-12 h-12 rounded"
                    width={300}
                    height={300}
                  />
                  <span className="font-semibold">{item?.serviceName}</span>
                </div>
              </div>
            );
          case "Sub Services":
            return item?.subservices?.length ? item.subservices[0].name : "N/A";
          case "Packages":
            return item?.subservices?.length &&
              item.subservices[0]?.packages?.length
              ? item.subservices[0].packages[0].name
              : "N/A";

          case "Duration":
            return item?.subservices[0]?.packages[0]?.duration;
          case "Status":
            return (
              <span
                className={
                  item?.status === "Active"
                    ? "text-green-500"
                    : item?.status === "Inactive"
                    ? "text-red-500"
                    : "text-yellow-500"
                }
              >
                {item?.status}
              </span>
            );
          case "Cost":
            return `AED${item?.subservices[0]?.packages[0]?.price}`;

          case "Action":
            return (
              <div className="flex justify-center gap-2 items-center">
                {/* <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] " /> */}
                <FiEdit
                  onClick={() => handleEditFormNavigate(item.id)}
                  className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                />
                <button
                  disabled={isPending}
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
