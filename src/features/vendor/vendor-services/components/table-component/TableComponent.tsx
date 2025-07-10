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
import { useState } from "react";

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

  const RenderVisibleAndMore = ({ namesString }: { namesString: string }) => {
    const [show, setShow] = useState(false);
    const names = namesString
      .split(",")
      .map((n) => n.trim())
      .filter(Boolean);

    const visible = names.slice(0, 1);
    const hidden = names.slice(1);

    return (
      <span>
        {visible.join(", ")}
        {hidden.length > 0 && !show && (
          <span
            className="text-blue-500 cursor-pointer ml-1"
            onClick={() => setShow(true)}
          >
            ,more
          </span>
        )}
        {hidden.length > 0 && show && <span>, {hidden.join(", ")}</span>}
      </span>
    );
  };

  const columnKeyMap: Record<string, keyof (typeof paginatedProducts)[0]> = {
    "Service Id": "addServiceId",
    Services: "subservices",
    Category: "serviceName",
    Status: "status",
  };

  const customSortHandlers: Record<
    string,
    (
      a: (typeof paginatedProducts)[number],
      b: (typeof paginatedProducts)[number]
    ) => number
  > = {
    Services: (a, b) =>
      (a.subservices[0]?.name || "").localeCompare(
        b.subservices[0]?.name || ""
      ),

    "Sub Services": (a, b) =>
      (a.subservices?.length || 0) - (b.subservices?.length || 0),

    Duration: (a, b) =>
      Number(a.subservices[0]?.packages?.[0]?.duration || 0) -
      Number(b.subservices[0]?.packages?.[0]?.duration || 0),

    Cost: (a, b) =>
      Number(a.subservices[0]?.packages?.[0]?.price || 0) -
      Number(b.subservices[0]?.packages?.[0]?.price || 0),

    // 🆕 Packages - by first package name (if applicable)
    Packages: (a, b) =>
      (a.subservices[0]?.packages?.[0]?.name || "").localeCompare(
        b.subservices[0]?.packages?.[0]?.name || ""
      ),
  };


  return (
    <Table
      columnKeyMap={columnKeyMap}
      customSortHandlers={customSortHandlers}
      variant="short"
      headerStyles={{
        "Service Id": "min-w-[10rem] 2xl:min-w-[10vw]",
        Service: "min-w-[18rem] 2xl:min-w-[20vw]",
        "Sub Services": "min-w-[14rem] 2xl:min-w-[18vw]",
        Packages: "min-w-[14rem] 2xl:min-w-[18vw]",
        Duration: "min-w-[10rem] 2xl:min-w-[15vw]",
        Status: "min-w-[10rem] 2xl:min-w-[15vw]",
        Cost: "min-w-[10rem] 2xl:min-w-[10vw]",
        Action: "min-w-[10rem] 2xl:min-w-[10vw]",
      }}
      headers={[
        "Service Id",
        "Service",
        "Sub Services",
        "Packages",
        "Duration",
        "Status",
        "Cost",
        "Action",
      ]}
      sortable={[
        "Service Id",
        "Services",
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
          return <p className="text-center py-10">Loading data...</p>;
        }
        switch (header) {
          case "Service Id":
            return item?.addServiceId;
          case "Service":
            return (
              <div className="flex flex-row items-center space-x-4 pl-2">
                {/* Image Section */}
                <div className="w-12 h-12 2xl:w-[4vw] 2xl:h-[4vw] flex-shrink-0">
                  <Image
                    src={item?.imageUrl}
                    alt={item?.serviceName}
                    className="w-full h-full rounded object-cover"
                    width={300}
                    height={200}
                  />
                </div>

                {/* Text Section */}
                <span className="text-start">{item?.serviceName}</span>
              </div>
            );
          case "Sub Services": {
            const subservices = item?.subservices || [];
            const namesString = subservices.map((s) => s.name).join(", ");
            return <RenderVisibleAndMore namesString={namesString} />;
          }
          case "Packages": {
            const subservices = item.subservices[0]?.packages || [];
            const namesString = subservices.map((s) => s.name).join(", ");
            return <RenderVisibleAndMore namesString={namesString} />;
          }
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
            return `AED ${item?.subservices[0]?.packages[0]?.price}`;
          case "Action":
            return (
              <div className="flex justify-center gap-2 items-center">
                <FiEdit
                  onClick={() => handleEditFormNavigate(item.id)}
                  className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]"
                />
                <button
                  disabled={isPending}
                  onClick={() => handleDeleteProduct(item?.id)}
                >
                  <MdDeleteOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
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
