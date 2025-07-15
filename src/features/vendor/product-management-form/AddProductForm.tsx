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
  useAuthStore,
  useSingleSubCategoryQuery,
  useUpdateVendorProductsMutation,
  useVendorBrandQuery,
  useVendorCreateProductMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
// import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
  // const { role: userRole } = useAuthStore();
  const { activeSession } = useAuthStore();
  const userRole = activeSession?.user?.role;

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
    const isNew = !editData;
    let isValid = true;
    const errorLog: Record<string, string> = {};

    //  Field validators
    const validateRequired = (field: keyof ProductFormData, msg: string) => {
      const val = formData[field];
      if (isNew && (!val || val.toString().trim() === "")) {
        setError(field, { type: "manual", message: msg });
        errorLog[field] = msg;
        isValid = false;
      } else clearErrors(field);
    };

    const validateNumber = (
      field: keyof ProductFormData,
      msg: string,
      allowZero = false
    ) => {
      const value = Number(formData[field]);
      if (isNaN(value) || value < 0 || (!allowZero && value === 0)) {
        setError(field, { type: "manual", message: msg });
        errorLog[field] = msg;
        isValid = false;
      } else clearErrors(field);
    };

    //  Barcode image required
    if (selectBarImage.length === 0) {
      setError("barcode", { type: "manual", message: "Barcode is required" });
      return;
    }

    //  New Product Validations
    if (isNew) {
      const requiredFields: [keyof ProductFormData, string][] = [
        ["name", "Product name is required"],
        ["description", "Product description is required"],
        ["sku", "SKU is required"],
        ["price", "Valid price is required"],
        ["manageStock", "Manage stock field is required"],
        ["packagingType", "Packaging type is required"],
        ["deliveryAvailable", "Delivery availability is required"],
        ["status", "Status is required"],
        ["categoryId", "Please select a valid category"],
        ["subcategoryId", "Please select a valid subcategory"],
        ["finalPrice", "Final price is required"],
        ["weightDimension", "Weight dimension is required"],
        ["material", "Material is required"],
        ["color", "Color is required"],
        ["brandName", "Brand name is required"],
        ["size", "Size is required"],
        ["weight", "Weight is required"],
      ];
      requiredFields.forEach(([field, msg]) => validateRequired(field, msg));

      const numberFields: {
        field: keyof ProductFormData;
        msg: string;
        allowZero?: boolean;
      }[] = [
        { field: "price", msg: "Price must be greater than 0" },
        {
          field: "discount",
          msg: "Discount cannot be negative",
          allowZero: true,
        },
        { field: "tax", msg: "Tax cannot be negative", allowZero: true },
        {
          field: "stockQuantity",
          msg: "Stock quantity cannot be negative",
          allowZero: true,
        },
        {
          field: "lowStockAlert",
          msg: "Low stock alert cannot be negative",
          allowZero: true,
        },
        {
          field: "shippingCharges",
          msg: "Shipping charges cannot be negative",
          allowZero: true,
        },
        {
          field: "variantPrices",
          msg: "Variant prices must be greater than 0",
        },
      ];
      numberFields.forEach(({ field, msg, allowZero }) =>
        validateNumber(field, msg, allowZero)
      );

      if (!formData.popularTags || formData.popularTags.length === 0) {
        setError("popularTags", {
          type: "manual",
          message: "At least one tag is required",
        });
        errorLog["popularTags"] = "At least one tag is required";
        isValid = false;
      } else clearErrors("popularTags");

      if (selectImage.length === 0) {
        toast.error("At least one product image is required");
        errorLog["gallery"] = "At least one product image is required";
        isValid = false;
      }
    }

    console.log("Validation Errors:", errorLog);
    if (!isValid) return;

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
      onCreateProduct(payload);
    }
    router.push(`/${userRole}/products`); // Short role-based redirect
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
