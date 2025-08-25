"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Dropdown, InputField, VendorHeadingTitle } from "@/components";
import {
  IVendorInventoryResponsePayload,
  TVendorInventoryResponseData,
  useAllCategoryQuery,
  useAuthStore,
  useCreateInventoryMutation,
  useSingleSubCategoryQuery,
  useUpdateInventoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";
import { ToastContainer } from "react-toastify";

/**
 * Interface representing the form data for inventory.
 */
interface FormData {
  supplier: string;
  productName: string;
  categoryId: string;
  subcategoryId: string;
  stockQuantity: number;
  unitPrice: number;
  totalValue: number;
  status: string;
}

/**
 * Inventorys component for creating and updating vendor inventory details.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {TVendorInventoryResponseData} [props.editData] - Data to pre-fill the form for editing.
 * @returns {JSX.Element} The form component for managing inventory data.
 */
export function Inventorys({
  editData,
}: {
  editData?: TVendorInventoryResponseData;
}) {
  const route = useRouter();
  const { activeSession } = useAuthStore();
  const userRole = activeSession?.user?.role;

  // Initialize react-hook-form
  const { register, handleSubmit, setValue, reset } = useForm<FormData>();

  // State to hold selected category ID
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  // Fetch all categories
  const { data: categoryData } = useAllCategoryQuery();
  const categoryOptions = categoryData?.map((item) => item.name) || [];

  // Fetch subcategories based on selected category
  const { data: fetchedSingleSubCategoryData } = useSingleSubCategoryQuery(
    selectedCategoryId || ""
  );

  const subCategoryOptions =
    fetchedSingleSubCategoryData?.[0]?.subcategories?.map(
      (item) => item.name
    ) || [];

  /**
   * Handle successful inventory creation.
   *
   * @param {TVendorInventoryResponseData} data - The response data after successful creation.
   */
  const handleCreateSuccess = (data: TVendorInventoryResponseData) => {
    toast.success(data.message);
    reset(); // Reset form after success
  };

  /**
   * Handle inventory creation error.
   *
   * @param {IApiError} error - The error response from the API.
   */
  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  // Create inventory mutation
  const { isPending: isCreating, onCreateInventory } =
    useCreateInventoryMutation({
      onSuccessCallback: handleCreateSuccess,
      onErrorCallback: handleCreateError,
    });

  /**
   * Handle successful inventory update.
   *
   * @param {TVendorInventoryResponseData} data - The response data after successful update.
   */
  const handleUpdateSuccess = (data: TVendorInventoryResponseData) => {
    toast.success(data.message);
  };

  /**
   * Handle inventory update error.
   *
   * @param {IApiError} error - The error response from the API.
   */
  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  // Update inventory mutation
  const { isPending: isUpdating, onUpdateInventory } =
    useUpdateInventoryMutation({
      onSuccessCallback: handleUpdateSuccess,
      onErrorCallback: handleUpdateError,
    });

  /**
   * Set default values for the form when editing existing data.
   */
  useEffect(() => {
    if (editData) {
      Object.keys(editData).forEach((key) => {
        const value = editData[key as keyof FormData];
        if (typeof value === "object" && value !== null && "name" in value) {
          setValue(key as keyof FormData, value);
        } else {
          setValue(key as keyof FormData, value);
        }
      });
      setSelectedCategoryId(editData.categoryId);
    }
  }, [editData, setValue]);

  /**
   * Handle form submission.
   *
   * @param {FormData} data - The form data submitted by the user.
   */
  const onSubmit = (data: FormData) => {
    const payload: IVendorInventoryResponsePayload = {
      productName: data.productName,
      categoryId: data.categoryId,
      subcategoryId: data.subcategoryId,
      stockQuantity: Number(data.stockQuantity),
      unitPrice: Number(data.unitPrice),
      totalValue: Number(data.totalValue),
      supplier: data.supplier,
      status: data.status,
    };

    if (
      !data.productName ||
      !data.categoryId ||
      !data.status ||
      !data.stockQuantity ||
      !data.subcategoryId ||
      !data.supplier ||
      !data.totalValue ||
      !data.unitPrice
    ) {
      toast.error("Fill all the input fields or dropdown.");
      return;
    }

    if (editData) {
      // Update existing inventory
      onUpdateInventory({ id: editData.id, payload });
      route.push(`/${userRole}/inventory`);
    } else {
      // Create new inventory
      onCreateInventory(payload);
      route.push(`/${userRole}/inventory`);
    }
  };

  /**
   * Handle category selection.
   *
   * @param {string} value - The selected category value.
   */
  const handleSelectCategory = (value: string) => {
    const selectedCategory = categoryData?.find((item) => item.name === value);
    if (selectedCategory) {
      setSelectedCategoryId(selectedCategory.id);
      setValue("categoryId", selectedCategory.id);
    }
  };

  /**
   * Handle subcategory selection.
   *
   * @param {string} value - The selected subcategory value.
   */
  const handleSelectSubCategory = (value: string) => {
    const selectedSubCategory = fetchedSingleSubCategoryData?.[0].subcategories?.find(
      (item) => item.name === value
    );
    if (selectedSubCategory) {
      setValue("subcategoryId", selectedSubCategory.id);
    }
  };

  /**
   * Handle stock status selection.
   *
   * @param {string} value - The selected stock status value.
   */
  const handleSelectStock = (value: string) => {
    let stockValue = "";
    if (value === "In Stock") stockValue = "IN_STOCK";
    if (value === "Out of stock") stockValue = "OUT_OF_STOCK";
    if (value === "Discontinued") stockValue = "DISCONTINUED";
    setValue("status", stockValue);
  };

  return (
    <div className="px-4 md:px-10 xl:px-[4vw] py-2 lg:py-[2vw] bg-[#f8f7fa]">
      <VendorHeadingTitle
        title={editData ? "Edit Inventory" : "Add Inventory"}
        breadcrumbs={[
          { label: "Dashboard", href: "#" },
          { label: editData ? "Edit Inventory" : "Add Inventory" },
        ]}
        showButton
        buttonTitle={editData ? "Update" : "Save"}
        disabled={isCreating || isUpdating}
        onClick={handleSubmit(onSubmit)}
      />

      <div className="shadow-lg rounded-lg bg-white p-[1rem] 2xl:p-[2vw]">
        <h2 className="text-[1.3rem] 2xl:text-[1.3vw]  font-semibold mb-4">
          General Information
        </h2>
        <div onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Product Name */}
          <InputField
            {...register("productName")}
            placeholder="Enter product name"
            required
          />

          {/* Category and Subcategory */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Dropdown
              options={categoryOptions}
              onSelect={handleSelectCategory}
              placeholder={editData ? editData.categoryId : "Select category"}
            />
            <Dropdown
              options={subCategoryOptions}
              onSelect={handleSelectSubCategory}
              placeholder={
                editData ? editData.subcategoryId : "Select subcategory"
              }
            />
          </div>

          {/* Stock Quantity and Unit Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              {...register("stockQuantity")}
              type="number"
              placeholder="Enter stock quantity"
              required
              onChange={(e) => {
                const stockQuantity = Number(e.target.value);
                const unitPrice = Number(
                  document.querySelector<HTMLInputElement>(
                    "input[name='unitPrice']"
                  )?.value || 0
                );
                setValue("stockQuantity", stockQuantity);
                setValue("totalValue", stockQuantity * unitPrice);
              }}
            />
            <InputField
              {...register("unitPrice")}
              type="number"
              placeholder="Enter unit price"
              required
              onChange={(e) => {
                const unitPrice = Number(e.target.value);
                const stockQuantity = Number(
                  document.querySelector<HTMLInputElement>(
                    "input[name='stockQuantity']"
                  )?.value || 0
                );
                setValue("unitPrice", unitPrice);
                setValue("totalValue", stockQuantity * unitPrice);
              }}
            />
          </div>

          {/* Total Value and Supplier */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              {...register("totalValue")}
              type="number"
              placeholder="Enter total value"
              required
              readOnly 
            />
            <InputField
              {...register("supplier")}
              placeholder="Enter supplier"
              required
            />
          </div>

          {/* Status */}
          <Dropdown
            options={["In Stock", "Out of stock", "Discontinued"]}
            onSelect={handleSelectStock}
            placeholder={editData ? editData.status : "Select status"}
          />
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}
