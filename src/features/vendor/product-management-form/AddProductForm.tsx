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
    const selected = fetchedSingleSubCategoryData?.find(
      (item) => item.name === value
    );
    if (selected) {
      setFormData((prev) => ({ ...prev, subcategoryId: selected.id }));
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
    let isValid = true;

    // name validation
    if (!formData.name || formData.name.trim() === "") {
      setError("name", { type: "manual", message: "Product name is required" });
      isValid = false;
    } else {
      clearErrors("name");
    }

    // description validation
    if (!formData.description || formData.description.trim() === "") {
      setError("description", {
        type: "manual",
        message: "Product description is required",
      });
      isValid = false;
    } else {
      clearErrors("description");
    }

    // sku validation
    if (!formData.sku || formData.sku.trim() === "") {
      setError("sku", { type: "manual", message: "SKU is required" });
      isValid = false;
    } else {
      clearErrors("sku");
    }

    // price validation
    if (!formData.price || Number(formData.price) <= 0) {
      setError("price", { type: "manual", message: "Valid price is required" });
      isValid = false;
    } else {
      clearErrors("price");
    }

    // discount validation (optional, example: discount can't be negative)
    if (formData.discount) {
      setError("discount", {
        type: "manual",
        message: "Discount cannot be negative",
      });
      isValid = false;
    } else {
      clearErrors("discount");
    }

    // tax validation (optional, example: tax can't be negative)
    if (formData.tax) {
      setError("tax", { type: "manual", message: "Tax cannot be negative" });
      isValid = false;
    } else {
      clearErrors("tax");
    }

    // stockQuantity validation
    if (formData.stockQuantity < 0) {
      setError("stockQuantity", {
        type: "manual",
        message: "Stock quantity cannot be negative",
      });
      isValid = false;
    } else {
      clearErrors("stockQuantity");
    }

    // lowStockAlert validation
    if (formData.lowStockAlert < 0) {
      setError("lowStockAlert", {
        type: "manual",
        message: "Low stock alert cannot be negative",
      });
      isValid = false;
    } else {
      clearErrors("lowStockAlert");
    }

    // manageStock validation
    if (!formData.manageStock || formData.manageStock.trim() === "") {
      setError("manageStock", {
        type: "manual",
        message: "Manage stock field is required",
      });
      isValid = false;
    } else {
      clearErrors("manageStock");
    }

    // barcode validation
    if (!formData.barcode || formData.barcode.trim() === "") {
      setError("barcode", { type: "manual", message: "Barcode is required" });
      isValid = false;
    } else {
      clearErrors("barcode");
    }

    // packagingType validation
    if (!formData.packagingType || formData.packagingType.trim() === "") {
      setError("packagingType", {
        type: "manual",
        message: "Packaging type is required",
      });
      isValid = false;
    } else {
      clearErrors("packagingType");
    }

    // shippingCharges validation
    if (formData.shippingCharges) {
      setError("shippingCharges", {
        type: "manual",
        message: "Shipping charges cannot be negative",
      });
      isValid = false;
    } else {
      clearErrors("shippingCharges");
    }

    // deliveryAvailable validation
    if (
      !formData.deliveryAvailable ||
      formData.deliveryAvailable.trim() === ""
    ) {
      setError("deliveryAvailable", {
        type: "manual",
        message: "Delivery availability is required",
      });
      isValid = false;
    } else {
      clearErrors("deliveryAvailable");
    }

    // gallery images validation
    if (selectImage.length === 0) {
      toast.error("At least one product image is required");
      isValid = false;
    }

    // status validation
    if (!formData.status || formData.status.trim() === "") {
      setError("status", { type: "manual", message: "Status is required" });
      isValid = false;
    } else {
      clearErrors("status");
    }

    // categoryId validation
    if (!formData.categoryId || formData.categoryId.trim() === "") {
      toast.error("Please select a valid category");
      isValid = false;
    }

    // subcategoryId validation
    if (!formData.subcategoryId || formData.subcategoryId.trim() === "") {
      toast.error("Please select a valid subcategory");
      isValid = false;
    }

    // finalPrice validation
    if (!formData.finalPrice || formData.finalPrice.trim() === "") {
      setError("finalPrice", {
        type: "manual",
        message: "Final price is required",
      });
      isValid = false;
    } else {
      clearErrors("finalPrice");
    }

    // weightDimension validation
    if (!formData.weightDimension || formData.weightDimension.trim() === "") {
      setError("weightDimension", {
        type: "manual",
        message: "Weight dimension is required",
      });
      isValid = false;
    } else {
      clearErrors("weightDimension");
    }

    // quantity validation
    if (formData.quantity < 0) {
      setError("quantity", {
        type: "manual",
        message: "Quantity cannot be negative",
      });
      isValid = false;
    } else {
      clearErrors("quantity");
    }

    // popularTags validation (at least one tag non-empty)
    if (
      !formData.popularTags ||
      !Array.isArray(formData.popularTags) ||
      formData.popularTags.length === 0 ||
      formData.popularTags.some((tag) => tag.trim() === "")
    ) {
      setError("popularTags", {
        type: "manual",
        message: "At least one valid popular tag is required",
      });
      isValid = false;
    } else {
      clearErrors("popularTags");
    }

    // material validation
    if (!formData.material || formData.material.trim() === "") {
      setError("material", { type: "manual", message: "Material is required" });
      isValid = false;
    } else {
      clearErrors("material");
    }

    // color validation
    if (!formData.color || formData.color.trim() === "") {
      setError("color", { type: "manual", message: "Color is required" });
      isValid = false;
    } else {
      clearErrors("color");
    }

    // brandName validation
    if (!formData.brandName || formData.brandName.trim() === "") {
      setError("brandName", {
        type: "manual",
        message: "Brand name is required",
      });
      isValid = false;
    } else {
      clearErrors("brandName");
    }

    // variantPrices validation
    if (formData.variantPrices < 0) {
      setError("variantPrices", {
        type: "manual",
        message: "Variant prices cannot be negative",
      });
      isValid = false;
    } else {
      clearErrors("variantPrices");
    }

    // size validation
    if (!formData.size || formData.size.trim() === "") {
      setError("size", { type: "manual", message: "Size is required" });
      isValid = false;
    } else {
      clearErrors("size");
    }

    // weight validation
    if (!formData.weight || formData.weight.trim() === "") {
      setError("weight", { type: "manual", message: "Weight is required" });
      isValid = false;
    } else {
      clearErrors("weight");
    }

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
      // Update existing product
      onUpdateProducts({ id: id || "", payload });

      route.push("/admin/products");
    } else {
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
