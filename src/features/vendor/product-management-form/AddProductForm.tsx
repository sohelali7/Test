"use client";

import { useState } from "react";
import { VendorHeadingTitle } from "@/components";
import {
  DeliveryPackaging,
  GeneralInformation,
  InventoryStock,
  PricingDiscounts,
  ProductImages,
} from "./components";
import { IProductFormData } from "@/constants/product-management-form";
import { useVendorBrandQuery } from "@/services";


/**
 * Main Add Product Form Component
 */
export function AddProductForm() {   
  const [formData, setFormData] = useState<IProductFormData>({
    productName: "",
    brand: "",
    sku: "",
    description: "",
    price: "",
    discount: "",
    tax: "",
    finalPrice: "",
    stockQuantity: "",
    lowStockAlert: "",
    weight: "",
    shippingCharges: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSave = () => {
    console.log("Saving Product:", formData);
  };
    /* Fetching categories */
      const {
        isError,
        isLoading,
        data,
      } = useVendorBrandQuery();
    
      const hasNoData = !data || data.length === 0;
      const categoryShouldRenderFallback =
        isLoading || isError || hasNoData;
      console.log(categoryShouldRenderFallback);
  
      const handleSelectBrand = (value: string) => {
      const findBrandId = data?.find((item) => item.name === value);
      if (findBrandId) {
        const categoryId = findBrandId?.id;
        setFormData((prevState) => ({ ...prevState, category: categoryId }));
      }
    };
     const brandfilterData = data?.map((item) => item.name);

  return (
    <div className="bg-gray-200 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title="Add Product"
        breadcrumbs={[
          { label: "Dashboard", href: "/vendor" },
          { label: "Add Product" },
        ]}
        showButton={true}
        buttonTitle="Save"
        onClick={handleSave}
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
          <GeneralInformation description={formData.description} productName={formData.productName}   brandData={brandfilterData||[]} handleSelectBrand={handleSelectBrand}  handleChange={handleChange} />
        </div>
        <div className="my-2">
          {/* Pricing & Discounts */}
          <PricingDiscounts formData={formData} handleChange={handleChange} />
        </div>
        <div className="my-2">
          {/* Inventory & Stock */}
          <InventoryStock formData={formData} handleChange={handleChange} />
        </div>
        <div className="my-2">
          {/* Delivery & Packaging */}
          <DeliveryPackaging formData={formData} handleChange={handleChange} />
        </div>
      </div>
    </div>
  );
}
