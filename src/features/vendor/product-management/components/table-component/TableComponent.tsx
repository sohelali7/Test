import { IoEyeOutline } from "react-icons/io5";
import { Table } from "@/components";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { IProductManagementListResponseData, IVendorDeleteProductResponse, useVendorDeleteProductMutation } from "@/services";
import { IApiError } from "@/utils";

/**
 * Interface defining the props for the TableComponent.
 * @property {IProductManagementListResponseData[]} paginatedProducts - The list of products to be displayed in the table.
 */

interface TableProps {
  paginatedProducts: IProductManagementListResponseData[];
  VendorProductRefetch: () => void;
}

/**
 * TableComponent - A reusable table component for displaying product details.
 * 
 * @param {TableProps} props - The properties object.
 * @returns {JSX.Element} - The table component displaying product data.
 */
export function TableComponent({ paginatedProducts, VendorProductRefetch}: TableProps) {

 const handleDeleteProduct = (id: string) => {
    onDeleteProduct(id);
  };
  const handleDeleteSuccessCallback = (data: IVendorDeleteProductResponse) => {
    console.log(data);
    VendorProductRefetch();
    // router.push("/vendor/product-management");
  };

  const handleDeleteErrorCallback = (error: IApiError) => {
    console.log("Error:Register>>", error);
  };

  const { isPending: productDelete, onDeleteProduct } =
    useVendorDeleteProductMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });
     
  return (
    <Table
      headerStyles={{
        "Product ID": "min-w-[12rem] 2xl:min-w-[8vw]",
        "Product Name": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Category": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Quantity": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Price": "min-w-[10rem] 2xl:min-w-[15vw]",
        "Delivery Status": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Offers": "min-w-[10rem] 2xl:min-w-[10vw]",
        "Date Added": "min-w-[15rem] 2xl:min-w-[15vw]",
        "Status": "min-w-[8rem] 2xl:min-w-[8vw]",
         "Action": "min-w-[8rem] 2xl:min-w-[8vw]",
      }}
      headers={[
        "Product ID",
        "Product Name",
        "Category",
        "Quantity",
        "Price",
        "Offers",
        "Date Added",
        "Status",
        "Action",
      ]}
      data={paginatedProducts}
  
      renderCell={(item, header) => {
        
        switch (header) {
          case "Product ID":
            return item?.id;
          case "Product Name":
            return item?.name;
          case "Category":
            return item?.category;
          case "Quantity":
            return item?.quantity;
          case "Price":
            return item?.price;
          case "Offers":
            return item?.discount;
          case "Date Added":
            return item?.offer;
          case "Status":
            return (
              <span
                className={
                  item?.status === "Delivered"
                    ? "text-green-500"
                    : item?.status === "Cancelled"
                    ? "text-red-500"
                    : "text-yellow-500"
                }
              >
                {item?.status}
              </span>
            );
          // case "Total":
          //   return `$${item?.offer}`;
          // case "discount":
          //   return (
          //     <span
          //       className={
          //         item?.offer === "Paid" ? "text-green-500" : "text-red-500"
          //       }
          //     >
          //       {item?.discount}
          //     </span>
          //   );
          case "Action":
            return (
              <div className="flex justify-around items-center">
                <IoEyeOutline className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
                <FiEdit className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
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