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
// import { IProductFormData } from "@/constants/product-management-form";
import { ICreateProductFormPayload,TCreateProductResponseData, useAllCategoryQuery, useSingleSubCategoryQuery, useVendorBrandQuery, useVendorCreateProductMutation} from "@/services";
import { IApiError } from "@/utils";
// import { useForm } from "react-hook-form";

/**
 * Main component for adding a new product.
 * This component includes various sections such as General Information,
 * Pricing & Discounts, Inventory & Stock, Delivery & Packaging, and Image Upload.
 */

interface FormData {
  productName: string,
    brand: string,
    sku: string
    description: string
    price: string
    discount: string
    tax: string
    finalPrice: string
    stockQuantity: string
    lowStockAlert: string
    weight: string
    shippingCharges: string
    category:string
    subCategory:string
}
const initialFormValues= {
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
    category:"",
    subCategory:"",
  }
export function AddProductForm() {   
  /**
   * State to manage form data for product details.
   */
  // const [formData, setFormData] = useState<IProductFormData>({
    
  // });

  const [formData, setFormData] = useState<FormData>(initialFormValues);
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
      const body:ICreateProductFormPayload ={
        productName: formData.productName,
        brand: formData.brand,
        sku: formData.sku,
        description: formData.description,
        price: formData.price,
        discount: formData.discount,
        tax: formData.tax,
        finalPrice: formData.finalPrice,
        stockQuantity: formData.stockQuantity,
        lowStockAlert: formData.lowStockAlert,
        weight: formData.weight,
        shippingCharges: formData.shippingCharges,
        category: formData.category,
        subCategory: formData.subCategory,
        manageStock: ""
      }
        console.log("Form Data Submitted:", body);
        onCreateProduct(body);
    
  };
  
  /**
   * Fetches vendor brand data from the API.
   */
  const { isError, isLoading, data } = useVendorBrandQuery();
  //  const category = selectedCategoryId || ""
 
   // State to hold selected category ID
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  //  const { setValue } = useForm<FormData>();

  // Fetch  categories
    const { data: categoryData } = useAllCategoryQuery();
    const categoryOptions = categoryData?.map((item) => item.name) || [];
  
    // Fetch subcategories based on selected category
    const { data: fetchedSingleSubCategoryData } = useSingleSubCategoryQuery(
    selectedCategoryId || ""
  );
  const subCategoryOptions =
    fetchedSingleSubCategoryData?.map((item) => item.name) || [];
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
   * Handle category selection.
   *
   * @param {string} value - The selected category value.
   */
  const handleSelectCategory = (value: string) => {
    const selectedCategory = categoryData?.find((item) => item.name === value);
    if (selectedCategory) {
      setSelectedCategoryId(selectedCategory.id);
      // setValue("category", selectedCategory.id);
    }
  };

  /**
   * Handle subcategory selection.
   *
   * @param {string} value - The selected subcategory value.
   */
  const handleSelectSubCategory = (value: string) => {
    const selectedSubCategory = fetchedSingleSubCategoryData?.find(
      (item) => item.name === value
    );
    if (selectedSubCategory) {
      // setValue("Subcategory", selectedSubCategory.id);
    }
  };
  /**
   * Extracts brand names from the fetched data for the dropdown selection.
   */
  const brandfilterData = data?.map((item) => item.name);



  const handleCreateSupportSuccessCallback = (data: TCreateProductResponseData) => {
    console.log(data);
    
    // Reset the form data to initial values after a successful operation
    setFormData(initialFormValues);
  };
  
  
    /**
   * Callback function to handle errors during the support creation process.
   * @param {IApiError} error - The error object returned from the API.
   */
  const handleCreateSupportErrorCallback = (error: IApiError) => {
      console.log(error);
  };
  
  /**
   * Custom hook to create support using mutation.
   * - `isPending`: Indicates whether the request is in progress.
   * - `onCreateSupport`: Function to trigger the support creation process.
   */
  const { isPending, onCreateProduct } = useVendorCreateProductMutation({
      /**
       * Callback function to execute upon a successful API response.
       */
      onSuccessCallback: handleCreateSupportSuccessCallback,
  
      /**
       * Callback function to execute upon an API error response.
       */
      onErrorCallback: handleCreateSupportErrorCallback
  });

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
        disabled={isPending}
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
            handleSelectCategory={handleSelectCategory}
            handleSelectSubCategory={handleSelectSubCategory}
            categoryOptions={categoryOptions}
            subCategoryOptions={subCategoryOptions}
          />
        </div>

        <div className="my-2">
          {/* Pricing & Discounts Section */}
          <PricingDiscounts
            price={formData.price} 
            tax={formData.tax}
            discount={formData.discount}
            finalPrice={formData.finalPrice}
            
             handleChange={handleChange} />
        </div>

        <div className="my-2">
          {/* Inventory & Stock Section */}
          <InventoryStock stockQuantity={formData.stockQuantity} lowStockAlert={formData.lowStockAlert}  handleChange={handleChange} />
        </div>

        <div className="my-2">
          {/* Delivery & Packaging Section */}
          <DeliveryPackaging formData={formData} handleChange={handleChange} />
        </div>
      </div>
    </div>
  );
}
