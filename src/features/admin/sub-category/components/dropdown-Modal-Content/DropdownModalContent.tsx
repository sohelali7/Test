import { Button, Dropdown, InputField } from "@/components";
import {
  ICreateCategoryResponse,
  IUpdateSubCategoryResponse,
  TCategory,
  TSubCategory,
  useAllCategoryQuery,
  useCreateSubCategoryMutation,
  useUpdateSubCategoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

interface DropdownModalContentProps {
  onCancel: () => void;
  onConfirm: () => void;
  editSubCategoryData?: TSubCategory | null;
  singleSubCategoryRefetch: () => void;
}

interface FormData {
  name: string;
}

export function DropdownModalContent({
  onCancel,
  onConfirm,
  editSubCategoryData,
  singleSubCategoryRefetch,
}: DropdownModalContentProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    defaultValues: {
      name: editSubCategoryData?.name || "",
    },
  });

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [selectedCategoryName, setSelectedCategoryName] = useState<string>("");

  const { data: categoryListData } = useAllCategoryQuery();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const categoryData = (categoryListData as TCategory[]) || [];

  const categoryNewData = categoryData.map((item) => item?.name);

  useEffect(() => {
    if (editSubCategoryData && categoryData.length > 0) {
      const matchedCategory = categoryData.find(
        (cat) => cat.id === editSubCategoryData.categoryId.id
      );
      if (matchedCategory) {
        setSelectedCategoryId(matchedCategory.id);
        setSelectedCategoryName(matchedCategory.name);
      }
    }
  }, [editSubCategoryData, categoryData]);

  const handleUpdateSuccess = (data: ICreateCategoryResponse) => {
    toast.success(data.message || "Sub Category created successfully!");
    reset();
    onConfirm();
    singleSubCategoryRefetch();
  };

  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onCreateSubCategory, isPending } = useCreateSubCategoryMutation({
    onSuccessCallback: handleUpdateSuccess,
    onErrorCallback: handleUpdateError,
  });

  const handleUpdateSubCategorySuccess = (data: IUpdateSubCategoryResponse) => {
    toast.success(data.message || "Sub Category Updated successfully!");
    reset();
    onConfirm();
    singleSubCategoryRefetch();
  };

  const handleUpdateSubCategoryError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onEditSubCategory } = useUpdateSubCategoryMutation({
    onSuccessCallback: handleUpdateSubCategorySuccess,
    onErrorCallback: handleUpdateSubCategoryError,
  });

  const handleSelectCategory = (value: string) => {
    const selected = categoryData.find((item) => item.name === value);
    if (selected) {
      setSelectedCategoryId(selected.id);
      setSelectedCategoryName(selected.name);
    }
  };

  const onConfirme = (formData: FormData) => {
    const payload = {
      name: formData.name,
      categoryId: selectedCategoryId,
    };

    if (!selectedCategoryId) {
      toast.error("Please select a category.");
      return;
    }

    if (editSubCategoryData) {
      const body = {
        id: editSubCategoryData.id,
        payload: payload,
      };
      onEditSubCategory(body);
    } else {
      onCreateSubCategory(payload);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onConfirme)}
      className="space-y-4 2xl:py-[1vw] gap-4"
    >
      <div className="md:mt-1 md:mr-4 w-full 2xl:pb-3">
        <label className="block text-black mb-1 2xl:text-[1vw]">
        Category 
        </label>
        <Dropdown
          options={categoryNewData}
          placeholder="Category"
          selected={selectedCategoryName}
          onSelect={handleSelectCategory}
        />
      </div>

      <div>
        <label className="block text-black mb-1 2xl:text-[1vw]">
          Sub Category 
        </label>
        <InputField
          type="text"
          {...register("name", {
            required: "Sub Category Name is required",
          })}
          placeholder="Enter Sub Category Name"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div className="flex justify-center gap-3 2xl:py-2 ">
        <Button
          type="button"
          variant="btnbackgroundpurple"
          title="Cancel"
          onClick={onCancel}
          widthClass="w-[8rem] 2xl:w-[9vw]"
          heightClass="2xl:h-[3vw]"
          customeclass="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
        />

        <Button
          type="submit"
          variant="purple"
          title={
            editSubCategoryData ? "Update Sub Category" : "Add Sub Category"
          }
          disabled={isPending}
          widthClass="w-[12rem] 2xl:w-[10vw]"
          heightClass="2xl:h-[3vw]"
          customeclass="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        />
      </div>
    </form>
  );
}
