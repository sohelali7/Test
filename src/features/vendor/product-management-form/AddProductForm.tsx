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
  const {
    setError,
    clearErrors,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormData>();
  const { data: brandData } = useVendorBrandQuery();
  const { data: categoryData, isLoading, isError } = useAllCategoryQuery();
  const { data: fetchedSingleSubCategoryData } = useSingleSubCategoryQuery(
    selectedCategoryId || ""
  );

  const brandOptions = brandData?.map((item) => item.name) || [];

  const categoryOptions = categoryData?.map((item) => item.name) || [];

  const subCategoryOptions =
    fetchedSingleSubCategoryData?.[0]?.subcategories?.map(
      (item) => item.name
    ) || [];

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
    console.log("fetchedSingleSubCategoryData", fetchedSingleSubCategoryData);
    if (fetchedSingleSubCategoryData) {
      const selected = fetchedSingleSubCategoryData[0].subcategories.find(
        (item) => item.name === value
      );
      if (selected) {
        console.log("fetchedSingleSubCategoryData", selected.id);
        setFormData((prev) => ({ ...prev, subcategoryId: selected.id }));
      }
    }
  };

  const handleCreateSuccess = (data: TCreateProductResponseData) => {
    toast.success(data.message);
    setFormData(initialFormValues);
  };

  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: isCreating, onCreateProduct } =
    useVendorCreateProductMutation({
      onSuccessCallback: handleCreateSuccess,
      onErrorCallback: handleCreateError,
    });

  const handleSave = () => {
    // const isNewProduct = !editData;
    // let isValid = true;
    // const errorLog: Record<string, string> = {};

    // if (selectBarImage.length === 0) {
    //   setError("barcode", {
    //     type: "manual",
    //     message: "Barcode is required",
    //   });
    //   return;
    // }

    // const validateRequiredField = (
    //   field: keyof ProductFormData,
    //   message: string
    // ) => {
    //   if (
    //     isNewProduct &&
    //     (!formData[field] || formData[field]?.toString().trim() === "")
    //   ) {
    //     setError(field, { type: "manual", message });
    //     errorLog[field] = message;
    //     isValid = false;
    //   } else {
    //     clearErrors(field);
    //   }
    // };

    // if (isNewProduct) {
    //   // Required fields validation (only for new product)
    //   validateRequiredField("name", "Product name is required");
    //   validateRequiredField("description", "Product description is required");
    //   validateRequiredField("sku", "SKU is required");
    //   validateRequiredField("price", "Valid price is required");
    //   validateRequiredField("manageStock", "Manage stock field is required");

    //   validateRequiredField("packagingType", "Packaging type is required");
    //   validateRequiredField(
    //     "deliveryAvailable",
    //     "Delivery availability is required"
    //   );
    //   validateRequiredField("status", "Status is required");
    //   validateRequiredField("categoryId", "Please select a valid category");
    //   validateRequiredField(
    //     "subcategoryId",
    //     "Please select a valid subcategory"
    //   );
    //   validateRequiredField("finalPrice", "Final price is required");
    //   validateRequiredField("weightDimension", "Weight dimension is required");
    //   validateRequiredField("material", "Material is required");
    //   validateRequiredField("color", "Color is required");
    //   validateRequiredField("brandName", "Brand name is required");
    //   validateRequiredField("size", "Size is required");
    //   validateRequiredField("weight", "Weight is required");

    //   //  Number fields validation (only for new product)
    //   const numberFields: {
    //     field: keyof ProductFormData;
    //     message: string;
    //     allowZero?: boolean;
    //   }[] = [
    //     { field: "price", message: "Price must be greater than 0" },
    //     {
    //       field: "discount",
    //       message: "Discount cannot be negative",
    //       allowZero: true,
    //     },
    //     { field: "tax", message: "Tax cannot be negative", allowZero: true },
    //     {
    //       field: "stockQuantity",
    //       message: "Stock quantity cannot be negative",
    //       allowZero: true,
    //     },
    //     {
    //       field: "lowStockAlert",
    //       message: "Low stock alert cannot be negative",
    //       allowZero: true,
    //     },
    //     {
    //       field: "shippingCharges",
    //       message: "Shipping charges cannot be negative",
    //       allowZero: true,
    //     },
    //     {
    //       field: "variantPrices",
    //       message: "Variant prices must be greater than 0",
    //     },
    //   ];

    //   numberFields.forEach(({ field, message, allowZero }) => {
    //     const value = Number(formData[field]);
    //     if (isNaN(value) || value < 0 || (!allowZero && value === 0)) {
    //       setError(field, { type: "manual", message });
    //       errorLog[field] = message;
    //       isValid = false;
    //     } else {
    //       clearErrors(field);
    //     }
    //   });

    //   // Popular Tags validation
    //   if (!formData.popularTags || formData.popularTags.length === 0) {
    //     setError("popularTags", {
    //       type: "manual",
    //       message: "At least one tag is required",
    //     });
    //     errorLog["popularTags"] = "At least one tag is required";
    //     isValid = false;
    //   } else {
    //     clearErrors("popularTags");
    //   }

    //   //  Gallery images validation
    //   if (selectImage.length === 0) {
    //     toast.error("At least one product image is required");
    //     errorLog["gallery"] = "At least one product image is required";
    //     isValid = false;
    //   }
    // }

    // console.log("Validation Errors:", errorLog);

    // if (!isValid) return;

    //  Prepare payload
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
      onUpdateProducts({ id: id || "", payload });
    } else {
      console.log(payload);
      onCreateProduct(payload);
    }
    route.push("/vendor/products");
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
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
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
            errors={errors}
          />
        </div>

        <div className="my-2">
          <PricingDiscounts
            errors={errors}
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
            errors={errors}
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
            errors={errors}
          />
        </div>

        <div className="my-2">
          <DeliveryPackaging
            errors={errors}
            formData={formData}
            handleChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
}
