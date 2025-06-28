"use client";

import { JSX } from "react";
import { InputField } from "@/components";
// import { IRegisterVendorRequestPayload } from "@/services";
// import { ChangeEvent } from "react";

/**
 * Props for the `BankAccountDetailsForm` component.
 */
// interface BusinessDetailsFormProps {
//   formData: Partial<IRegisterVendorRequestPayload>;
//   errors: Partial<{
//     accountNumber: string;
//     iban: string;
//     bankAddress: string;
//     swiftCode: string;
//     photo: string;
//     recipientName: string;
//   }>;
//   handleInputChange: <T extends keyof IRegisterVendorRequestPayload>(
//     field: T,
//     value: string | File | null
//   ) => void;
// }

/**
 * `BankAccountDetailsForm` component renders the form for collecting bank account details,
 * including account number, IBAN, bank address, SWIFT code, recipient name, and photo.
 *
 * @param {BusinessDetailsFormProps} props - Props containing form data, errors, and a handler for input changes.
 * @returns {JSX.Element} The rendered form.
 */
export const BankAccountDetailsForm = (): //   {
//   formData,
//   errors,
//   handleInputChange,
// }: BusinessDetailsFormProps
JSX.Element => {
  return (
    <div className="w-[18rem] lg:w-[27rem] 2xl:w-[40vw] 2xl:leading-[4vw]">
      {/* Account Number Input */}
      <InputField
        customClassName="bg-transparent border-1 border-[#000000] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        placeholder="Account Number"
        name="accountNumber"
        type="number"
        // value={formData.accountNumber}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("accountNumber", e.target.value)
        // }
        // error={errors.accountNumber}
      />

      {/* IBAN Input */}
      <InputField
        customClassName="bg-transparent border-1 border-[#000000]"
        placeholder="IBAN"
        name="iban"
        // value={formData.iban}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("iban", e.target.value)
        // }
        // error={errors.iban}
      />

      {/* Bank Address Input */}
      <InputField
        customClassName="bg-transparent border-1 border-[#000000]"
        placeholder="Bank Address"
        name="bankAddress"
        // value={formData.bankAddress}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("bankAddress", e.target.value)
        // }
        // error={errors.bankAddress}
      />

      {/* SWIFT Code Input */}
      <InputField
        customClassName="bg-transparent border-1 border-[#000000]"
        placeholder="SWIFT Code"
        name="swiftCode"
        // value={formData.swiftCode}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("swiftCode", e.target.value)
        // }
        // error={errors.swiftCode}
      />

      {/* Recipient Name Input */}
      <InputField
        customClassName="bg-transparent border-1 border-[#000000]"
        placeholder="Recipient Name"
        name="recipientName"
        // value={formData.recipientName}
        // onChange={(e: ChangeEvent<HTMLInputElement>) =>
        //   handleInputChange("recipientName", e.target.value)
        // }
        // error={errors.recipientName}
      />

      {/* Display photo upload error */}
      {/* {errors.photo && <span className="text-red-500">{errors.photo}</span>} */}
    </div>
  );
};
