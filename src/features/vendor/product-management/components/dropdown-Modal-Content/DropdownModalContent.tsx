import { Button, InputField } from "@/components";
import {
  IDiscountDataPayload,
  IDiscountDataResponseData,
  useAddLimitedEditionMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";

interface DropdownModalContentProps {
  selected: string;
  onCancel: () => void;
  onConfirm: () => void;
  onChange: (value: string) => void;
}

export const formatTimeToBackend = (time: string): string => {
  if (!time) return "00:00:00";

  const [hours, minutes] = time.split(":");

  const formattedHours = hours?.padStart(2, "0") || "00";
  const formattedMinutes = minutes?.padStart(2, "0") || "00";

  return `${formattedHours}:${formattedMinutes}:00`;
};

export function DropdownModalContent({
  onCancel,
  onConfirm,
}: DropdownModalContentProps) {
  const handleUpdateSuccess = (data: IDiscountDataResponseData) => {
    toast.success(data.message);
    onConfirm();
  };

  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onCreateOffer } = useAddLimitedEditionMutation({
    onSuccessCallback: handleUpdateSuccess,
    onErrorCallback: handleUpdateError,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IDiscountDataPayload>();

  const onSubmit = (formData: IDiscountDataPayload) => {
    const payload: IDiscountDataPayload = {
      name: formData.name,
      discount: formData.discount,
      time: formatTimeToBackend(formData.time),
      // description: formData.description,
    };

    console.log("payload", payload);
    onCreateOffer(payload);
  };

  const handleTimeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");

    if (rawValue.length <= 2) {
      e.target.value = rawValue;
    } else if (rawValue.length <= 4) {
      e.target.value = `${rawValue.slice(0, 2)}:${rawValue.slice(2)}`;
    } else {
      e.target.value = `${rawValue.slice(0, 2)}:${rawValue.slice(2, 4)}`;
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Title"
          type="text"
          {...register("name", { required: "name is required" })}
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}

        {/* <InputField
          label="SubTitle"
          type="text"
          {...register("subTitle", { required: "SubTitle is required" })}
        />
        {errors.subTitle && (
          <p className="text-red-500 text-sm">{errors.subTitle.message}</p>
        )} */}
      </div>
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 ">
        <InputField
          label="Discount (%)"
          type="text"
          {...register("discount", { required: "Discount is required" })}
        />
        {errors.discount && (
          <p className="text-red-500 text-sm">{errors.discount.message}</p>
        )}
      </div>
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* <InputField
          label="Description"
          type="text"
          {...register("description", { required: "Description is required" })}
        />
        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description.message}</p>
        )} */}

        <InputField
          label="Offer Time (HH - MM)"
          type="text"
          maxLength={7}
          placeholder="e.g. 02 - 30"
          {...register("time")}
          onChange={handleTimeInputChange}
        />

        {errors.time && (
          <p className="text-red-500 text-sm">{errors.time.message}</p>
        )}
      </div>

      <div className="flex justify-center gap-3">
        <Button
          variant="btnbackgroundpurple"
          title="Cancel"
          onClick={onCancel}
          widthClass="w-[8rem]"
          customeclass="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
        />

        <Button
          variant="purple"
          title="Add"
          type="submit"
          widthClass="w-[8rem]"
          customeclass="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        />
      </div>
    </form>
  );
}
