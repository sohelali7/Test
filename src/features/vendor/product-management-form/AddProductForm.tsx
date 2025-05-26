"use client";

import { useEffect, useState } from "react";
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
  IAddVendorProductResponse,
  ProductFormData,
  TCreateProductResponseData,
  useAllCategoryQuery,
  useSingleSubCategoryQuery,
  useUpdateVendorProductsMutation,
  useVendorBrandQuery,
  useVendorCreateProductMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

const initialFormValues: ProductFormData = {
  name: "",
  description: "",
  sku: "",
  price: 0,
  discount: 0,
  tax: 0,
  stockQuantity: 0,
  lowStockAlert: 0,
  manageStock: "",
  barcode: "",
  packagingType: "",
  shippingCharges: 0,
  deliveryAvailable: "",
  gallery: [],
  status: "Active",
  isFeatured: false,
  categoryId: "",
  subcategoryId: "",
  finalPrice: "",
  weightDimension: "",
  quantity: 0,
  popularTags: [""],
  material: "",
  color: "",
  brandName: "",
  variantPrices: 0,
  size: "",
  weight: "",
  category: {
    created_at: "",
    id: "",
    name: "",
    updated_at: "",
  },
  subcategory: {
    created_at: "",
    id: "",
    name: "",
    updated_at: "",
  },
};

export function AddProductForm({
  editData,
  id,
}: {
  id?: string;
  editData?: ProductFormData;
}) {
  const route = useRouter();
  const [formData, setFormData] = useState<ProductFormData>(
    editData ? editData : initialFormValues
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [tags, setTags] = useState<string[]>([]);

  const [selectBarImage, setSelectBarImage] = useState<string>(
    editData ? editData?.barcode : ""
  );
  const [selectImage, setSelectImage] = useState<string[]>(
    editData ? editData?.gallery : []
  );
  const { handleSubmit, setValue } = useForm<ProductFormData>();
  const { data: brandData } = useVendorBrandQuery();
  const { data: categoryData, isLoading, isError } = useAllCategoryQuery();
  const { data: fetchedSingleSubCategoryData } = useSingleSubCategoryQuery(
    selectedCategoryId || ""
  );

  const brandOptions = brandData?.map((item) => item.name) || [];
  const categoryOptions = categoryData?.map((item) => item.name) || [];
  const subCategoryOptions =
    fetchedSingleSubCategoryData?.map((item) => item.name) || [];

  const hasNoData = !categoryData || categoryData.length === 0;
  const categoryShouldRenderFallback = isLoading || isError || hasNoData;
  console.log(categoryShouldRenderFallback);

  const handleChange = (field: string, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
    const selected = fetchedSingleSubCategoryData?.find(
      (item) => item.name === value
    );
    if (selected) {
      setFormData((prev) => ({ ...prev, subcategoryId: selected.id }));
    }
  };

  const handleCreateSuccess = (data: TCreateProductResponseData) => {
    console.log("Product Created Successfully:", data);
    setFormData(initialFormValues);
  };

  const handleCreateError = (error: IApiError) => {
    console.error("Error creating product:", error);
  };

  const { isPending: isCreating, onCreateProduct } =
    useVendorCreateProductMutation({
      onSuccessCallback: handleCreateSuccess,
      onErrorCallback: handleCreateError,
    });

  const handleSave = () => {
    const payload: ProductFormData = {
      ...formData,
      price: Number(formData.price),
      discount: Number(formData.discount),
      tax: Number(formData.tax),
      finalPrice: formData.finalPrice,
      stockQuantity: Number(formData.stockQuantity),
      lowStockAlert: Number(formData.lowStockAlert),
      shippingCharges: Number(formData.shippingCharges),
      quantity: Number(formData.quantity),
      isFeatured: Boolean(formData.isFeatured),
      popularTags: tags,
      gallery: selectImage,
      barcode: selectBarImage,
      variantPrices: Number(formData.variantPrices),
    };
    if (editData) {
      // Update existing product
      onUpdateProducts({ id: id || "", payload });
      console.log("payload:>>>>", payload);
      route.push("/admin/products");
    } else {
      console.log("payload:>>>>", payload);
      // Create new product
      onCreateProduct(payload);
      route.push("/admin/products");
    }
  };

  /**
   * Handle successful product update.
   *
   * @param {IAddVendorProductResponse} data - The response data after successful update.
   */
  const handleUpdateSuccess = (data: IAddVendorProductResponse) => {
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
  const { isPending, onUpdateProducts } = useUpdateVendorProductsMutation({
    onSuccessCallback: handleUpdateSuccess,
    onErrorCallback: handleUpdateError,
  });

  useEffect(() => {
    if (editData) {
      Object.keys(editData).forEach((key) => {
        const value = editData[key as keyof ProductFormData];

        if (key === "tags" && Array.isArray(value)) {
          // Set local tags state if editData contains 'tags'
          setTags(value as string[]);
        } else {
          // Set form values using react-hook-form
          setValue(key as keyof ProductFormData, value);
        }
      });
    }
  }, [editData, setValue]);

  const handleImageUpload = (image: string) => {
    setSelectImage((prev: string[]) => [...prev, image]);
  };

  return (
    <div className="bg-gray-200 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title={editData ? "Edit Product" : "Add Product"}
        breadcrumbs={[
          { label: "Dashboard", href: "/vendor" },
          { label: editData ? "Edit Product" : "Add Product" },
        ]}
        showButton
        disabled={isCreating || isPending}
        buttonTitle={editData ? "Update" : "Save"}
        onClick={handleSubmit(handleSave)}
      />
      <div onSubmit={handleSubmit(handleSave)} className="space-y-4">
        <div className="my-2">
          <ProductImages
            formData={formData}
            onImageUpload={handleImageUpload}
            selectImage={selectImage}
            setSelectImage={setSelectImage}
          />
        </div>

        <div className="my-2">
          <GeneralInformation
            editData={editData}
            formData={formData}
            name={formData.name}
            description={formData.description}
            brandData={brandOptions}
            categoryOptions={categoryOptions}
            subCategoryOptions={subCategoryOptions}
            handleChange={handleChange}
            handleSelectBrand={handleSelectBrand}
            handleSelectCategory={handleSelectCategory}
            handleSelectSubCategory={handleSelectSubCategory}
            tags={tags}
            setTags={setTags}
          />
        </div>

        <div className="my-2">
          <PricingDiscounts
            price={formData.price}
            tax={formData.tax}
            discount={formData.discount}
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
          <ProductVariants
            variantPrices={String(formData.variantPrices)}
            formData={formData}
            handleChange={handleChange}
          />
        </div>

        <div className="my-2">
          <InventoryStock
            handleChange={handleChange}
            stockQuantity={formData.stockQuantity}
            lowStockAlert={formData.lowStockAlert}
            formData={formData}
            setSelectBarImage={setSelectBarImage}
            selectBarImage={selectBarImage}
          />
        </div>

        <div className="my-2">
          <DeliveryPackaging formData={formData} handleChange={handleChange} />
        </div>
      </div>
    </div>
  );
}
