"use client";

import { InputField } from "@/components";
import { ChangeEvent, JSX, useState } from "react";
import { IAccountSetupForm } from "../../CustomerSignUp";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

interface AccountSetupFormProps {
  formData: IAccountSetupForm;
  errors: Partial<IAccountSetupForm>;
  handleInputChange: (
    field: keyof AccountSetupFormProps["formData"],
    value: string
  ) => void;
}

export const AccountSetupForm = ({
  formData,
  errors,
  handleInputChange,
}: AccountSetupFormProps): JSX.Element => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="w-[18rem] lg:w-[26rem] 2xl:w-[40vw] 2xl:leading-[4vw] space-y-2">
      <InputField
        placeholder="Full Name"
        customClassName="bg-transparent border-[#656565] rounded-xl h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        name="fullname"
        value={formData.fullName}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("fullName", e.target.value)
        }
        error={errors.fullName}
      />
      <InputField
        placeholder="Email"
        name="email"
        value={formData.email}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("email", e.target.value)
        }
        error={errors.email}
        customClassName="bg-transparent border-[#656565] rounded-xl h-[3rem] 2xl:h-[3vw] border-2 border-gray-300"
      />
      <InputField
        placeholder="Phone Number"
        name="number"
        type="text"
        value={formData.phoneNumber}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("phoneNumber", e.target.value)
        }
        error={errors.phoneNumber}
        customClassName="bg-transparent border-[#656565] rounded-xl h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        minLength={10}
        maxLength={10}
      />
      <InputField
        placeholder="Address"
        name="address"
        type="text"
        value={formData.address}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("address", e.target.value)
        }
        error={errors.address}
        customClassName="bg-transparent border-[#656565] rounded-xl h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
      />

      {/* Password Field */}
      <div className="relative">
        <InputField
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter Password"
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handleInputChange("password", e.target.value)
          }
          error={errors.password}
          righticon={
            showPassword ? (
              <AiOutlineEye className="text-[1.5rem] 2xl:text-[1.5vw]" />
            ) : (
              <AiOutlineEyeInvisible className="text-[1.5rem] 2xl:text-[1.5vw]" />
            )
          }
          onButtonChange={() => setShowPassword((prev) => !prev)}
          customClassName="bg-transparent border-[#656565] rounded-xl h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        />
      </div>

      {/* Confirm Password Field */}
      <div className="relative">
        <InputField
          name="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Enter Password"
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handleInputChange("confirmPassword", e.target.value)
          }
          error={errors.confirmPassword}
          righticon={
            showConfirmPassword ? (
              <AiOutlineEye className="text-[1.5rem] 2xl:text-[1.5vw]" />
            ) : (
              <AiOutlineEyeInvisible className="text-[1.5rem] 2xl:text-[1.5vw]" />
            )
          }
          onButtonChange={() => setShowConfirmPassword((prev) => !prev)}
          customClassName="bg-transparent border-[#656565] rounded-xl h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        />
      </div>
    </div>
  );
};
