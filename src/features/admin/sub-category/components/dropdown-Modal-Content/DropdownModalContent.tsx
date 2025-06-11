import { Button, Dropdown, InputField } from "@/components";
import {
  ICreateCategoryResponse,
  useAllCategoryQuery,
  useCreateSubCategoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

interface DropdownModalContentProps {
  onCancel: () => void;
  onConfirm: () => void;
}

interface FormData {
  name: string;
}

export function DropdownModalContent({
  onCancel,
  onConfirm,
}: DropdownModalContentProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const handleUpdateSuccess = (data: ICreateCategoryResponse) => {
    toast.success(data.message || "Category created successfully!");
    // Reset form after success
    reset();
    // Close the modal after success
    onConfirm();
  };

  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { data: categoryListData } = useAllCategoryQuery();

  const categoryData = categoryListData || [];

  const categoryNewData = categoryData?.map((item) => item?.name);

  const { onCreateSubCategory, isPending } = useCreateSubCategoryMutation({
    onSuccessCallback: handleUpdateSuccess,
    onErrorCallback: handleUpdateError,
  });

  const handleSelectCategory = (value: string) => {
    const selected = categoryData?.find((item) => item.name === value);
    if (selected) {
      setSelectedCategoryId(selected.id);
    }
  };

  // On form submit
  const onConfirme = (formData: FormData) => {
    const payload = {
      name: formData.name, // use formData from react-hook-form
      categoryId: selectedCategoryId,
    };

    // API call
    onCreateSubCategory(payload);
  };

  return (
    <form onSubmit={handleSubmit(onConfirme)} className="space-y-4">
      <div className="md:mt-1 md:mr-4 w-full">
        <Dropdown
          options={categoryNewData}
          placeholder="Category"
          onSelect={handleSelectCategory}
        />
      </div>

      {/* Sub Category Name Input */}
      <div>
        <label className="block text-black mb-1 2xl:text-[1vw]">
          Sub Category Name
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
          widthClass="w-[8rem] 2xl:w-[10vw]"
          customeclass="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
        />

        <Button
          type="submit"
          variant="purple"
          title="Add Category"
          disabled={isPending}
          widthClass="w-[8rem] 2xl:w-[10vw]"
          customeclass="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        />
      </div>
    </form>
  );
}
