"use client";

import { InputField } from "@/components";
import { ChangeEvent, JSX } from "react";
import { IAccountSetupForm } from "../../CustomerSignUp";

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
  return (
    <div className="w-[18rem] lg:w-[26rem] 2xl:w-[40vw] 2xl:leading-[4vw]">
      <InputField
        placeholder="Full Name"
        customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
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
        customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 "
      />

      <InputField
        customClassName="bg-transparent border-1 border-[#656565] h-[3rem] 2xl:h-[3vw] border-2 border-gray-300 pr-12"
        placeholder="phoneNumber"
        name="number"
        type="text"
        value={formData.phoneNumber}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("phoneNumber", e.target.value)
        }
        error={errors.phoneNumber}
        minLength={10}
        maxLength={10}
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
    </div>
  );
};
