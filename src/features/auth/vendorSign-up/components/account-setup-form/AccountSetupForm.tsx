"use client";

import { InputField } from "@/components";
import { ChangeEvent, JSX, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { IAccountSetupForm } from "../../VendorSignUp";

/**
 * Props for the `AccountSetupFormForm` component.
 */
interface AccountSetupFormProps {
  /**
   * The form data containing the input values for this step.
   */
  formData: IAccountSetupForm;

  /**
   * The error messages for form fields in this step.
   */
  errors: Partial<IAccountSetupForm>;

  /**
   * Callback function to handle input changes.
   *
   * @param {string} field - The name of the field being updated.
   * @param {string} value - The new value for the field.
   */
  handleInputChange: (
    field: keyof AccountSetupFormProps["formData"],
    value: string
  ) => void;
}

/**
 * `AccountSetupForm` component renders the third step of the sign-up process,
 * allowing the user to set a username and password for their account.
 *
 * @param {AccountSetupFormProps} props - Props containing form data, errors, and a handler for input changes.
 * @returns {JSX.Element} The rendered third step of the form.
 */
export const AccountSetupForm = ({
  formData,
  errors,
  handleInputChange,
}: AccountSetupFormProps): JSX.Element => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleButtonChange = () => {
    setShowPassword(!showPassword);
  };

  const handleConfirmPPasswordButtonChange = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <div className="w-[18rem] lg:w-[26rem] 2xl:w-[40vw] 2xl:leading-[4vw]">
      <InputField
        placeholder="Name"
        customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        name="fullName"
        value={formData.fullName}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("fullName", e.target.value)
        }
        error={errors.fullName}
      />
      <InputField
        placeholder="User Name"
        customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        name="username"
        value={formData.username}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("username", e.target.value)
        }
        error={errors.username}
      />

      <InputField
        placeholder="Email"
        name="email"
        value={formData.email}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("email", e.target.value)
        }
        error={errors.email}
        customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 "
      />
      <InputField
        placeholder="Mobile no."
        customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        name="phoneNumber"
        value={formData.phoneNumber}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("phoneNumber", e.target.value)
        }
        error={errors.phoneNumber}
      />

      <InputField
        customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        placeholder="Address"
        name="address"
        type="address"
        value={formData.address}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("address", e.target.value)
        }
        error={errors.address}
      />

      <div className="relative">
        <InputField
          placeholder="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          value={formData.password}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handleInputChange("password", e.target.value)
          }
          minLength={8}
          maxLength={15}
          error={errors.password}
          customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
          righticon={
            <div onClick={handleButtonChange} className="cursor-pointer">
              {showPassword ? (
                <AiOutlineEye className="text-[1.5rem] 2xl:text-[1.8vw]" />
              ) : (
                <AiOutlineEyeInvisible className=" text-[1.5rem] 2xl:text-[1.8vw]" />
              )}
            </div>
          }
        />
      </div>

      <InputField
        placeholder="Confirm Password"
        name="passwordConfirm"
        type={showConfirmPassword ? "text" : "password"}
        customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        value={formData.confirmPassword}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("confirmPassword", e.target.value)
        }
        minLength={8}
        maxLength={15}
        error={errors.confirmPassword}
        righticon={
          <div
            className="cursor-pointer"
            onClick={handleConfirmPPasswordButtonChange}
          >
            {showConfirmPassword ? (
              <AiOutlineEye className=" text-[1.5rem] 2xl:text-[1.8vw]" />
            ) : (
              <AiOutlineEyeInvisible className="text-[1.5rem] 2xl:text-[1.8vw]" />
            )}
          </div>
        }
      />
    </div>
  );
};
