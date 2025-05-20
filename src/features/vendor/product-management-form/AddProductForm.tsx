"use client";

import { useState } from "react";
import { VendorHeadingTitle } from "@/components";
import {
  DeliveryPackaging,
  GeneralInformation,
  InventoryStock,
  PricingDiscounts,
  ProductImages,
  ProductVariants,
} from "./components";
import {
  ICreateProductFormPayload,
  TCreateProductResponseData,
  useAllCategoryQuery,
  useSingleSubCategoryQuery,
  useVendorBrandQuery,
  useVendorCreateProductMutation,
} from "@/services";
import { IApiError } from "@/utils";

interface FormData {
  name: string;
  description: string;
  sku: string;
  price: number;
  discount: number;
  tax: number;
  finalPrice: string;
  stockQuantity: number;
  lowStockAlert: number;
  manageStock: boolean;
  barcode: string;
  packagingType: string;
  shippingCharges: number;
  deliveryAvailable: boolean;
  gallery: string[];
  status: "Active" | "Inactive" | string;
  isFeatured: boolean;
  categoryId: string;
  subcategoryId: string;
  brandId: string;
  weightDimension: string;
  quantity: number;
  productName: string;
  brand: string;
  weight: string;
}

const initialFormValues: FormData = {
  name: "",
  description: "",
  sku: "",
  price: 0,
  discount: 0,
  tax: 0,
  finalPrice: "",
  stockQuantity: 0,
  lowStockAlert: 0,
  manageStock: false,
  barcode: "",
  packagingType: "",
  shippingCharges: 0,
  deliveryAvailable: false,
  gallery: [],
  status: "Active",
  isFeatured: false,
  categoryId: "",
  subcategoryId: "",
  brandId: "",
  weightDimension: "",
  quantity: 0,
  productName: "",
  brand: "",
  weight: "",
};

export function AddProductForm() {
  const [formData, setFormData] = useState<FormData>(initialFormValues);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const {  data: brandData } = useVendorBrandQuery();
  const { data: categoryData } = useAllCategoryQuery();
  const { data: subCategoryData } = useSingleSubCategoryQuery(
    selectedCategoryId || ""
  );

  const brandOptions = brandData?.map((item) => item.name) || [];
  const categoryOptions = categoryData?.map((item) => item.name) || [];
  const subCategoryOptions = subCategoryData?.map((item) => item.name) || [];

  const handleCreateSuccess = (data: TCreateProductResponseData) => {
    console.log("Product Created Successfully:", data);
    setFormData(initialFormValues);
  };

  const handleCreateError = (error: IApiError) => {
    console.error("Error creating product:", error);
  };

  const { isPending, onCreateProduct } = useVendorCreateProductMutation({
    onSuccessCallback: handleCreateSuccess,
    onErrorCallback: handleCreateError,
  });

const handleChange = (field: string, value: string | number | boolean) => {
  setFormData((prev) => ({ ...prev, [field]: value }));
};



  const handleSave = () => {
    const payload: ICreateProductFormPayload = {
      ...formData,
      price: Number(formData.price),
      discount: Number(formData.discount),
      tax: Number(formData.tax),
      finalPrice: formData.finalPrice,
      stockQuantity: Number(formData.stockQuantity),
      lowStockAlert: Number(formData.lowStockAlert),
      shippingCharges: Number(formData.shippingCharges),
      quantity: Number(formData.quantity),
      manageStock: Boolean(formData.manageStock),
      deliveryAvailable: Boolean(formData.deliveryAvailable),
      isFeatured: Boolean(formData.isFeatured),
    };

    onCreateProduct(payload);
  };

  const handleSelectBrand = (value: string) => {
    const selected = brandData?.find((item) => item.name === value);
    if (selected) {
      setFormData((prev) => ({ ...prev, brandId: selected.id }));
    }
  };

  const handleSelectCategory = (value: string) => {
    const selected = categoryData?.find((item) => item.name === value);
    if (selected) {
      setSelectedCategoryId(selected.id);
      setFormData((prev) => ({ ...prev, categoryId: selected.id }));
    }
  };

  const handleSelectSubCategory = (value: string) => {
    const selected = subCategoryData?.find((item) => item.name === value);
    if (selected) {
      setFormData((prev) => ({ ...prev, subcategoryId: selected.id }));
    }
  };

  return (
    <div className="bg-gray-200 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title="Add Product"
        breadcrumbs={[
          { label: "Dashboard", href: "/vendor" },
          { label: "Add Product" },
        ]}
        showButton
        disabled={isPending}
        buttonTitle="Save"
        onClick={handleSave}
      />

      <div className="my-2">
        <ProductImages
          onImageUpload={(image) => {
            console.log("Uploaded Image:", image);
            setFormData((prev) => ({
              ...prev,
              gallery: [...prev.gallery, image],
            }));
          }}
        />
      </div>

      <div className="my-2">
        <GeneralInformation
          productName={formData.productName}
          description={formData.description}
          brandData={brandOptions}
          categoryOptions={categoryOptions}
          subCategoryOptions={subCategoryOptions}
          handleChange={handleChange}
          handleSelectBrand={handleSelectBrand}
          handleSelectCategory={handleSelectCategory}
          handleSelectSubCategory={handleSelectSubCategory}
        />
      </div>

      <div className="my-2">
        <PricingDiscounts
          price={Number(formData.price)}
          tax={Number(formData.tax)}
          discount={Number(formData.discount)}
          finalPrice={Number(formData.finalPrice)}
          handleChange={(field, value) => {
            const numericFields = ["price", "tax", "discount"];
            handleChange(
              field,
              numericFields.includes(field) ? Number(value) : value
            );
          }}
        />
      </div>

      <div className="my-2">
        <ProductVariants />
      </div>

      <div className="my-2">
        <InventoryStock
          stockQuantity={Number(formData.stockQuantity)}
          lowStockAlert={formData.lowStockAlert}
          manageStock={formData.manageStock}
          handleChange={handleChange}
        />
      </div>

      <div className="my-2">
        <DeliveryPackaging formData={formData} handleChange={handleChange} />
      </div>
    </div>
  );
}
