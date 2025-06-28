"use client";

import { JSX } from "react";
import { InputField } from "@/components";
// import { IBusinessDetailsForm } from "@/components/SignUp/SignUp";

/**
 * Props for the `BusinessDetails` component.
 */
// interface BusinessDetailsFormProps {
//   /**
//    * The form data containing the input values for this step.
//    */
//   formData: IBusinessDetailsForm;

//   /**
//    * The error messages for form fields in this step.
//    */
//   errors: Partial<{
//     businessEmail: string;
//     businessName: string;
//     businessAddress: string;
//     country: string;
//     city: string;
//     businessLicense: string;
//     registrationId: string;
//     uploadedFile: string;
//     tradeLicense: string;
//     passport: string;
//     vatCertificate: string;
//   }>;

//   /**
//    * Callback function to handle input changes.
//    *
//    * @param {string} field - The name of the field being updated.
//    * @param {string | File | null} value - The new value for the field.
//    */
//   handleInputChange: <T extends keyof IRegisterVendorRequestPayload>(
//     field: T,
//     value: string | File | null
//   ) => void;
//   handleLicenseFileUpload: (licenseFileUrl: string | null) => void;
//   handlePassportFileUpload: (passportFileUrl: string | null) => void;
//   handleCertificateFileUpload: (certificateFileUrl: string | null) => void;
// }

/**
 * `BusinessDetailsForm` component renders the second step of the sign-up process,
 * collecting additional business details like address and registration documents.
 *
 * @param {BusinessDetailsFormProps} props - Props containing form data, errors, and a handler for input changes.
 * @returns {JSX.Element} The rendered second step of the form.
 */
export const BusinessDetailsForm = (): //   {
//   formData,
//   errors,
//   handleInputChange,
//   handleLicenseFileUpload,
//   handlePassportFileUpload,
//   handleCertificateFileUpload,
// }: BusinessDetailsFormProps
JSX.Element => {
  return (
    <div className="w-[18rem] lg:w-[26rem] 2xl:w-[40vw] 2xl:leading-[4vw]">
      <InputField
        customClassName="bg-transparent border-1 border-[#000000]"
        placeholder="Business Name"
        name="businessName"
        // value={formData.businessName}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("businessName", e.target.value)
        // }
        // error={errors.businessName}
      />
      <InputField
        customClassName="bg-transparent border-1 border-[#000000]"
        name="businessEmail"
        placeholder="Business Email"
        // value={formData.businessEmail}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("businessEmail", e.target.value)
        // }
        // error={errors.businessEmail}
      />
      <InputField
        customClassName="bg-transparent border-1 border-[#000000]"
        name="businessAddress"
        placeholder="Business Address"
        // value={formData.businessAddress}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("businessAddress", e.target.value)
        // }
        // error={errors.businessAddress}
      />
      <InputField
        placeholder="Registration ID"
        customClassName="bg-transparent border-1 border-[#000000]"
        name="registrationId"
        // value={formData.registrationId}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("registrationId", e.target.value)
        // }
        // error={errors.registrationId}
      />
      <InputField
        placeholder="Business License Number"
        customClassName="bg-transparent border-1 border-[#000000] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        name="businessLicense"
        type="number"
        // value={formData.businessLicense}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("businessLicense", e.target.value)
        // }
        // error={errors.businessLicense}
      />
      <div className="flex flex-row justify-between gap-4 2xl:gap-6 ">
        <InputField
          placeholder="City"
          customClassName="bg-transparent border-1 border-[#000000] 2xl:w-[19.5vw] "
          name="city"
          // value={formData.city}
          // onChange={(e: ChangeEvent<HTMLInputElement>) =>
          //   handleInputChange("city", e.target.value)
          // }
          // error={errors.city}
        />
        <InputField
          placeholder="Country"
          customClassName="bg-transparent border-1 border-[#000000] 2xl:w-[19.5vw]"
          name="country"
          // value={formData.country}
          // onChange={(e: ChangeEvent<HTMLInputElement>) =>
          //   handleInputChange("country", e.target.value)
          // }
          // error={errors.country}
        />
      </div>
    </div>
  );
};
