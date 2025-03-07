"use client";

import { Button, InputField } from "@/components";
import { useForm } from "react-hook-form";

/**
 * Type definition for form fields.
 */
type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

/**
 * AccountForm Component
 *
 * A form to edit user profile details, including personal information, address, and password changes.
 * Uses `react-hook-form` for validation and form management.
 *
 * @returns {JSX.Element} The rendered AccountForm component.
 */
export function AccountForm(): JSX.Element {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  /**
   * Handles form submission.
   *
   * @param {FormValues} data - The submitted form data.
   */
  const onSubmit = (data: FormValues): void => {
    console.log("Form Data:", data);
  };

  return (
    <div className="bg-white px-[1rem] md:px-[4rem] py-[2rem] md:py-[4rem] rounded-lg shadow-md">
      <h2 className="text-[1rem] 2xl:text-[1.5vw] font-semibold text-purple-700 mb-4">
        Edit Your Profile
      </h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* First Name & Last Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
          <div>
            <InputField
              labelStyle="font-semibold"
              label="First Name"
              {...register("firstName", {
                required: "First name is required",
              })}
              placeholder="John"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">{errors.firstName.message}</p>
            )}
          </div>
          <div>
            <InputField
              labelStyle="font-semibold"
              label=" Last Name"
              {...register("lastName", { required: "Last name is required" })}
              placeholder="Doe"
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        {/* Email & Address */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 pt-2 ">
          <div>
            <InputField
              labelStyle="font-semibold"
              label="Email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email format",
                },
              })}
              placeholder="example@gmail.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>
          <div>
            <InputField
              labelStyle="font-semibold"
              label="Address"
              {...register("address", { required: "Address is required" })}
              placeholder="123 Main St, City"
            />
            {errors.address && (
              <p className="text-red-500 text-sm">{errors.address.message}</p>
            )}
          </div>
        </div>

        {/* Password Change Fields */}
        <div className="pt-2">
          {/* <label className="block text-gray-700 text-[1rem] 2xl:text-[1.3vw] pt-2"></label> */}
          <InputField
            labelStyle="font-semibold"
            label="Current Password"
            {...register("currentPassword", {
              required: "Current password is required",
            })}
            type="password"
          />
          {errors.currentPassword && (
            <p className="text-red-500 text-sm">
              {errors.currentPassword.message}
            </p>
          )}
        </div>

        <div className="pt-2">
          <InputField
            labelStyle="font-semibold"
            label="New Password"
            {...register("newPassword", {
              required: "New password is required",
            })}
            type="password"
          />
          {errors.newPassword && (
            <p className="text-red-500 text-sm">{errors.newPassword.message}</p>
          )}
        </div>

        <div className="pt-2">
          <InputField
            labelStyle="font-semibold"
            label=" Confirm New Password"
            {...register("confirmPassword", {
              required: "Confirm your new password",
            })}
            type="password"
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row justify-center md:justify-end mt-4 2xl:mt-[2vw] 2xl:gap-7 ">
          <Button
            customeclass=""
            title="Cancel"
            type="button"
            // className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md"
          />
          <Button
            customeclass=""
            title="Save Changes"
            type="submit"
            variant="teal"
          />
        </div>
      </form>
    </div>
  );
}
