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
 * Main component for adding a new product.
 * This component includes various sections such as General Information,
 * Pricing & Discounts, Inventory & Stock, Delivery & Packaging, and Image Upload.
 */
export function AddProductForm() {   
  /**
   * State to manage form data for product details.
   */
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

  /**
   * Handles changes in input fields and updates the state accordingly.
   * @param {string} field - The field name to update.
   * @param {string} value - The new value for the field.
   */
  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  /**
   * Function to handle saving the product details.
   * Currently logs the form data to the console.
   */
  const handleSave = () => {
    console.log("Saving Product:", formData);
  };
  
  /**
   * Fetches vendor brand data from the API.
   */
  const { isError, isLoading, data } = useVendorBrandQuery();

  /**
   * Determines if the fallback UI should be displayed when loading fails or data is unavailable.
   */
  const hasNoData = !data || data.length === 0;
  const categoryShouldRenderFallback = isLoading || isError || hasNoData;
  
  if (categoryShouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }
  /**
   * Handles brand selection and updates the form data with the selected brand ID.
   * @param {string} value - The selected brand name.
   */
  const handleSelectBrand = (value: string) => {
    const findBrandId = data?.find((item) => item.name === value);
    if (findBrandId) {
      const categoryId = findBrandId?.id;
      setFormData((prevState) => ({ ...prevState, category: categoryId }));
    }
  };

  /**
   * Extracts brand names from the fetched data for the dropdown selection.
   */
  const brandfilterData = data?.map((item) => item.name);

  return (
    <div className="bg-gray-200 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      {/* Page Header with Save Button */}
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
          {/* Product Image Upload Section */}
          <ProductImages
            onImageUpload={(image) => console.log("Uploaded Image:", image)}
          />
        </div>

        <div className="my-2">
          {/* General Information Section */}
          <GeneralInformation 
            description={formData.description} 
            productName={formData.productName} 
            brandData={brandfilterData || []} 
            handleSelectBrand={handleSelectBrand}  
            handleChange={handleChange} 
          />
        </div>

        <div className="my-2">
          {/* Pricing & Discounts Section */}
          <PricingDiscounts formData={formData} handleChange={handleChange} />
        </div>

        <div className="my-2">
          {/* Inventory & Stock Section */}
          <InventoryStock formData={formData} handleChange={handleChange} />
        </div>

        <div className="my-2">
          {/* Delivery & Packaging Section */}
          <DeliveryPackaging formData={formData} handleChange={handleChange} />
        </div>
      </div>
    </div>
  );
}
