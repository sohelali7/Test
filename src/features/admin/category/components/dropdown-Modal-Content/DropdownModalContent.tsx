import { Button, InputField } from "@/components";
import {
  ICreateCategoryResponse,
  IUpdateCategoryResponse,
  TCategory,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

interface DropdownModalContentProps {
  onCancel: () => void;
  onConfirm: () => void;
  editCategoryData?: TCategory | null;
  categoryRefetch: () => void;
}

interface FormData {
  name: string;
}

export function DropdownModalContent({
  onCancel,
  onConfirm,
  editCategoryData,
  categoryRefetch,
}: DropdownModalContentProps) {
  const {
    register, 
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    defaultValues: {
      name: editCategoryData?.name || "",
    },
  });

  const handleUpdateSuccess = (data: ICreateCategoryResponse) => {
    toast.success(data.message || "Category created successfully!");
    // Reset form after success
    reset();
    categoryRefetch();
    // Close the modal after success
    onConfirm();
  };

  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onCreateCategory, isPending } = useCreateCategoryMutation({
    onSuccessCallback: handleUpdateSuccess,
    onErrorCallback: handleUpdateError,
  });

  const handleUpdatecategorySuccess = (data: IUpdateCategoryResponse) => {
    toast.success(data.message || "Category Update successfully!");
    // Reset form after success
    reset();
    categoryRefetch();
    // Close the modal after success
    onConfirm();
  };

  const handleUpdatecategoryError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onEditCategory } = useUpdateCategoryMutation({
    onSuccessCallback: handleUpdatecategorySuccess,
    onErrorCallback: handleUpdatecategoryError,
  });

  // On form submit
  const onConfirme = (formData: FormData) => {
    const payload = {
      name: formData.name,
    };
    if (editCategoryData) {
      const body = {
        id: editCategoryData.id,
        payload: payload,
      };
      onEditCategory(body);
    } else {
      onCreateCategory(payload);
    }
  };

  return (
    <form onSubmit={handleSubmit(onConfirme)} className="space-y-4">
      <div>
        <label className="block text-black mb-1 2xl:text-[1vw]">
          Category Name
        </label>
        <InputField
          type="text"
          {...register("name", {
            required: "Category name is required",
          })}
          placeholder="Enter Category Name"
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
          type="submit" // always submit
          variant="purple"
          title={editCategoryData ? "Update Category" : "Add Category"} // Change button label
          disabled={isPending}
          widthClass="w-[8rem] 2xl:w-[10vw]"
          customeclass="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        />
      </div>
    </form>
  );
}
