"use client";
import { InputField, Button } from "@/components";
import {
  ICommonApiResponse,
  useEmailStore,
  useSendEmailMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { EmailIcon } from "@/features/icons";

//interface for props
interface StepOneProps {
  onNext: () => void;
  goBack: () => void;
}

//type of send email values
type TSendMailValues = {
  email: string;
};

/**
 * StepOne Component
 *
 * This is the first step in the "Forgot Password" flow.
 * It includes a form where users input their email to request a reset link.
 * On form submission, the `onNext` callback is triggered to proceed to the next step.
 *
 * Props:
 * - onNext: A callback function to navigate to the next step in the flow.
 */

export function StepOne({ onNext, goBack }: StepOneProps) {
  const { addNewEmail } = useEmailStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TSendMailValues>();

  // On successful login, store session and redirect
  const handleSuccessCallback = (data: ICommonApiResponse) => {
    toast.success(data?.message || "OTP sent to email successfully");
    setTimeout(() => {
      onNext();
    }, 1000);
  };

  // On login failure, show error
  const handleErrorCallback = (error: IApiError) => {
    const response = error as { data?: { message?: string } };
    if (error) {
      const errMsg =
        response?.data?.message ||
        error?.message ||
        "Otp sent failed. Please try again.";
      toast.error(errMsg);
    }
  };

  // Use mutation hook for login API
  const { submitSendEmail } = useSendEmailMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });

  const onSubmit = (data: TSendMailValues) => {
    // Call your API when form is submitted
    submitSendEmail({
      email: data.email,
    });
    addNewEmail({ email: data.email });
  };
  return (
    <section>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 2xl:gap-[1vw] items-center"
      >
        <div className="flex flex-col gap-2 2xl:gap-[0.5vw] w-full lg:w-[25em] 2xl:w-[30vw] ">
          <InputField
            placeholder="Enter Email"
            type="email"
            {...register("email", { required: "Email is required" })}
            customClassName="bg-transparent border-1 border-[#656565] h-[4rem] 2xl:h-[4vw] 
                              border-2 border-gray-300 rounded-xl 2xl:text-[1.3vw] "
            lefticon={
              <EmailIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
            }
          />
          {errors.email && (
            <span className="text-red-500 text-[1rem] 2xl:text-[1.2vw]">
              {errors.email.message}
            </span>
          )}
        </div>

        <div className="flex gap-4 2xl:gap-[1vw] mt-2">
          <Button
            customeclass=""
            onClick={goBack}
            type="button"
            className="text-primary text-md 2xl:text-[1.125vw] py-2 2xl:py-[0.5vw] px-4 2xl:px-[1vw] border border-primary rounded-md"
            title="Cancel"
            variant="purpleOutline"
          />
          <Button
            variant="purple"
            customeclass=""
            type="submit"
            title="Submit"
          />
        </div>
      </form>
    </section>
  );
}
