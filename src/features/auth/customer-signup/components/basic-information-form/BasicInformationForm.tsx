"use client";

import { Dropdown, InputField, UploadFileInput } from "@/components";
import { IBasicInformationForm } from "@/components/SignUp/SignUp";
import { ChangeEvent, JSX, useState } from "react";
import { IoCloudUploadOutline } from "react-icons/io5";

/**
 * Props for the `BasicInformationForm` component.
 */
interface BasicInformationFormProps {
  /**
   * The form data containing the input values for this step.
   */
  formData: IBasicInformationForm;

  /**
   * The error messages for form fields in this step.
   */
  errors: Partial<{
    businessName: string;
    email: string;
    phoneNumber: string;
    businessType: string;
    trnNumber: string;
  }>;

  /**
   * Callback function to handle input changes.
   *
   * @param {string} field - The name of the field being updated.
   * @param {string} value - The new value for the field.
   */
  handleInputChange: (
    field: keyof BasicInformationFormProps["formData"],
    value: string
  ) => void;

  handleFileUpload: (photo: string | null) => void;
}

/**
 * `BasicInformationForm` component renders the first step of the sign-up process,
 * collecting information about the business.
 *
 * @param {BasicInformationFormProps} props - Props containing form data, errors, and a handler for input changes.
 * @returns {JSX.Element} The rendered first step of the form.
 */
export const BasicInformationForm = ({
  formData,
  errors,
  handleInputChange,
  handleFileUpload,
}: BasicInformationFormProps): JSX.Element => {
  const handleSelect = (value: string) => {
    handleInputChange("businessType", value);
  };
  const [photoUploaded, setPhotoUploaded] = useState(false);
  return (
    <div className="mt-6 2xl:mt-[2vw]">
      <h1 className="text-[1.2rem] 2xl:text-[1.5vw] mb-[1vw]">
        Basic Information
      </h1>
      <InputField
        customClassName="bg-transparent border-1 border-[#000000] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        placeholder="Phone Number"
        name="phoneNumber"
        type="number"
        value={formData.phoneNumber}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("phoneNumber", e.target.value.replace(/\D/g, ""))
        }
        error={errors.phoneNumber}
        minLength={7}
        maxLength={12}
      />
      <InputField
        customClassName="bg-transparent border-1 border-[#000000] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        placeholder="UAE TRN Number"
        name="UAE-TRN"
        type="number"
        value={formData.trnNumber}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleInputChange("trnNumber", e.target.value)
        }
        error={errors.trnNumber}
      />
      <Dropdown
        options={["Retail", "Wholesale", "Manufacturer"]}
        placeholder="Business Type"
        onSelect={handleSelect}
      />
      <span className="text-red-500">{errors.businessType}</span>

      {/* File upload for photo */}
      <div className="mt-4">
        <UploadFileInput
          fileId="photo-upload"
          placeholder="Upload Photo"
          // onFileUpload={handleFileUpload}
          onFileUpload={(url) => {
            handleFileUpload(url);
            if (url) setPhotoUploaded(true);
          }}
          icon={photoUploaded ? <IoCloudUploadOutline size={24} /> : null}
        />
      </div>
    </div>
  );
};
