// Import required modules and components
import { Table } from "@/components";
import { MdDeleteOutline } from "react-icons/md"; // Delete icon
import { FiEdit } from "react-icons/fi"; // Edit icon
import {
  IDeleteProductResponse,
  TAdminVendorListResponseData,
  useDeleteInventoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useRouter } from "next/navigation"; // For route navigation
import { toast } from "react-toastify"; // For showing toast messages
import { formatDate } from "@/services/apis/helpers"; // For formatting date

// Define the prop types for VendorTable
interface TableProps {
  paginatedProducts: TAdminVendorListResponseData[]; // Data for table rows
  AdminVendorListRefetch: () => void; // Refetch function to reload vendor data
}

// VendorTable component
export function VendorTable({
  paginatedProducts,
  AdminVendorListRefetch,
}: TableProps) {
  const route = useRouter(); // For programmatic navigation

  // Delete handler
  const handleDeleteProduct = (id: string) => {
    onDeleteInventory(id); // Trigger the mutation
  };

  // Callback when delete is successful
  const handleDeleteSuccessCallback = (data: IDeleteProductResponse) => {
    toast.success(data.message); // Show success message
    AdminVendorListRefetch(); // Refetch updated vendor list
  };

  // Callback when delete fails
  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error.message); // Show error message
  };

  // Hook to perform delete mutation
  const { isPending: productDelete, onDeleteInventory } =
    useDeleteInventoryMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  // Navigate to edit form on edit button click
  const handleUpdateForm = (id: string) => {
    route.push(`/vendor/add-inventory/${id}`);
  };

  return (
    <Table
      // Define min-width styles for table headers
      headerStyles={{
        Id: "min-w-[25rem] 2xl:min-w-[8vw]",
        "Seller Name": "min-w-[15rem] 2xl:min-w-[15vw]",
        Email: "min-w-[10rem] 2xl:min-w-[10vw]",
        Mobile: "min-w-[10rem] 2xl:min-w-[10vw]",
        Created: "min-w-[10rem] 2xl:min-w-[10vw]",
        Status: "min-w-[10rem] 2xl:min-w-[10vw]",
        Action: "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      // Define headers of the table
      headers={[
        "Id",
        "Seller Name",
        "Email",
        "Mobile",
        "Created",
        "Status",
        "Action",
      ]}
      // Pass table data
      data={paginatedProducts}
      // Define how each cell will render based on the header
      renderCell={(item, header) => {
        switch (header) {
          case "Id":
            return item.id;
          case "Seller Name":
            return item.name;
          case "Email":
            return item.email;
          case "Mobile":
            return item.phoneNumber;
          case "Created":
            return formatDate(item.created_at); // Format creation date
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
                {/* Edit button */}
                <button onClick={() => handleUpdateForm(item?.id)}>
                  <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
                </button>

                {/* Delete button */}
                <button
                  disabled={productDelete} // Disable button while deleting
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
