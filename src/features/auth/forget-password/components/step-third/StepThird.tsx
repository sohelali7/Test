"use client";
import { InputField, Button } from "@/components";
import {
  ICommonApiResponse,
  useEmailStore,
  useResetPasswordMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { CiLock } from "react-icons/ci";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

//Step Two Props
interface StepThreeProps {
  onPrev: () => void;
  userRole: string;
}

//Type Reset Password Value
type TResetPasswordValue = {
  newPassword: string;
  passwordConfirm: string;
};

/**
 * StepThird Component
 */
export function StepThird({ onPrev, userRole }: StepThreeProps) {
  const router = useRouter();
  const { activeEmail, removeEmail } = useEmailStore();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  //use form
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<TResetPasswordValue>();

  // On successful login, store session and redirect
  const handleSuccessCallback = (data: ICommonApiResponse) => {
    toast.success(data?.message || "Password reset successfully");
    setTimeout(() => {
      if (userRole === "customer") {
        router.push("/sign-in/customer");
      } else {
        router.push("/sign-in/vendor");
      }
    }, 1000);
    removeEmail();
  };

  // On login failure, show error
  const handleErrorCallback = (error: IApiError) => {
    const response = error.error as { data?: { message?: string } };
    if (error) {
      const errMsg =
        response?.data?.message ||
        error?.message ||
        "Reset password failed. Please try again.";
      toast.error(errMsg);
    }
  };

  // Use mutation hook for login API
  const { onResetPassword, isPending: isLoading } = useResetPasswordMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });

  const onSubmit = (data: TResetPasswordValue) => {
    // Call your API when form is submitted
    onResetPassword({
      email: activeEmail?.email || "",
      newPassword: data.newPassword,
      passwordConfirm: data.passwordConfirm,
    });
  };
  return (
    <section>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 2xl:gap-[1vw] items-center"
      >
        <div className="flex flex-col gap-2 2xl:gap-[0.5vw] w-full relative">
          <InputField
            label="New Password"
            placeholder="New Password"
            type={showNewPassword ? "text" : "password"}
            customClassName="bg-transparent border-1 border-[#656565] h-[4rem] 2xl:h-[4vw] border-2 border-gray-300 pr-12"
            {...register("newPassword", {
              required: "This field is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            error={errors.newPassword?.message}
            lefticon={
              <CiLock className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
            }
          />

          {/* Eye icon on the right */}
          <div
            className="absolute right-4 top-[3.2rem] 2xl:top-[1.1vw] transform -translate-y-1/2 cursor-pointer"
            onClick={() => setShowNewPassword(!showNewPassword)}
          >
            {showNewPassword ? (
              <AiOutlineEye className="w-[1.5rem] h-[1.5rem]  2xl:w-[2vw] 2xl:h-[2vw]" />
            ) : (
              <AiOutlineEyeInvisible className="w-[1.5rem] h-[1.5rem]  2xl:w-[2vw] 2xl:h-[2vw]" />
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2 2xl:gap-[0.5vw] w-full relative">
          <InputField
            customClassName="bg-transparent border-1 border-[#656565] h-[4rem] 2xl:h-[4vw] border-2 border-gray-300 pr-12"
            label="Confirm Password"
            placeholder="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            {...register("passwordConfirm", {
              required: "This field is required",
              validate: {
                matchesPassword: (value) =>
                  value === watch("newPassword") || "Passwords must match",
              },
            })}
            error={errors.passwordConfirm?.message}
            lefticon={
              <CiLock className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
            }
          />

          {/* Eye toggle icon */}
          <div
            className="absolute right-4 top-[3.2rem] 2xl:top-[1.1vw] transform -translate-y-1/2 cursor-pointer"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? (
              <AiOutlineEye className="w-[1.5rem] h-[1.5rem]  2xl:w-[2vw] 2xl:h-[2vw]" />
            ) : (
              <AiOutlineEyeInvisible className="w-[1.5rem] h-[1.5rem]  2xl:w-[2vw] 2xl:h-[2vw]" />
            )}
          </div>
        </div>

        <div className="flex gap-4 2xl:gap-[1vw] ">
          <Button
            customeclass=""
            onClick={onPrev}
            type="button"
            className="text-primary text-md 2xl:text-[1.125vw] py-2 2xl:py-[0.5vw] px-4 2xl:px-[1vw] border border-primary rounded-md"
            title="Cancel"
            variant="purpleOutline"
          />
          <Button
            variant="purple"
            customeclass=""
            type="submit"
            disabled={isLoading}
            title="Reset Password"
          />
        </div>
      </form>
    </section>
  );
}
