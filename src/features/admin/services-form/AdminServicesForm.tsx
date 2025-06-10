"use client";

import { useState } from "react";
import { VendorHeadingTitle } from "@/components";
import { AddPackages, GeneralInformation, ProductImages } from "./components";
import { ProductFormData } from "@/constants/services";

/**
 * Main Add Services Form Component
 */

export const initialvalue = {
  name: "",
  description: "",
  sku: "",
  price: 0,
  discount: 0,
  tax: 0,
  finalPrice: "0",
  stockQuantity: 0,
  lowStockAlert: 0,
  manageStock: false,
  barcode: "",
  packagingType: "",
  shippingCharges: 0,
  deliveryAvailable: false,
  gallery: [],
  status: "Inactive", // or "Active"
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

export function AdminServicesForm() {
  const [formData, setFormData] = useState<ProductFormData>(initialvalue);

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="bg-gray-200 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title="Add Service"
        breadcrumbs={[
          { label: "Dashboard", href: "/vendor" },
          { label: "Add Service " },
        ]}
        showButton={true}
        buttonTitle="Save"
      />
      <div>
        <div className="my-2">
          {/* Product Image Upload */}
          <ProductImages
            onImageUpload={(image) => console.log("Uploaded Image:", image)}
          />
        </div>

        <div className="my-2">
          {/* General Information */}
          <GeneralInformation formData={formData} handleChange={handleChange} />
        </div>
        <div className="my-2">
          {/* Pricing & Discounts */}
          <AddPackages />
        </div>
      </div>
    </div>
  );
}
