import { IoEyeOutline } from "react-icons/io5";
import { Table } from "@/components";
// import { IOrder } from "@/constants";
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

// Define Table Props with Product Type
interface TableProps {
  paginatedProducts: IVendorServiceListResponseData[];
  VendorServiceListRefetch: () => void;
  shouldRenderFallback: boolean
}

export function TableComponent({
  paginatedProducts,
  VendorServiceListRefetch,
  shouldRenderFallback,
}: TableProps) {

  const router = useRouter()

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

  const handleEditFormNavigate=(id:string)=>{
    router.push(`/vendor/add-services/${id}`)
  }

  return (
    <Table
      headerStyles={{
        ID: "min-w-[8rem] 2xl:min-w-[8vw]",
        Service: "min-w-[14rem] 2xl:min-w-[15vw]",
        "Sub Services": "min-w-[14rem] 2xl:min-w-[10vw]",
        Duration: "min-w-[10rem] 2xl:min-w-[15vw]",
        Status: "min-w-[10rem] 2xl:min-w-[15vw]",
        Cost: "min-w-[10rem] 2xl:min-w-[10vw]",
        Action: "min-w-[10rem] 2xl:min-w-[10vw]",
      }}
      headers={[
        "ID",
        "Service",
        "Sub Services",
        "Duration",
        "Status",
        "Cost",
        "Action",
      ]}
      data={paginatedProducts}
      renderCell={(item, header) => {
        if (shouldRenderFallback) {
          return <p className="text-center py-10">Loading or no data available...</p>;
        }
        switch (header) {
          case "ID":
            return item.id;
          case "Service":
            return item?.serviceName;
          case "Sub Services":
            return item?.subservices[0]?.name;
          case "Duration":
            return item?.packages[0]?.duration;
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
            return `$${item?.packages[0]?.price}`;

          case "Action":
            return (
              <div className="flex justify-around items-center">
                <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
                <FiEdit onClick={()=>handleEditFormNavigate(item.id)} className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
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
