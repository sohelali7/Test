"use client";

import { Button, InputField } from "@/components";
import {
  TAddCustomerAccountResponseData,
  useAuthStore,
  useUpdateCustomerAccountMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

/**
 * AccountForm Component
 *
 * A form to edit user profile details, including personal information, address, and password changes.
 * Uses `react-hook-form` for validation and form management.
 *
 * @returns {JSX.Element} The rendered AccountForm component.
 */
export function AccountForm(): JSX.Element {
  const [userName, setUserName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
    const [error, setError] = useState("");

  const { activeSession } = useAuthStore();

  useEffect(() => {
    if (activeSession?.user) {
      const currentUser = activeSession.user;
      setUserName(currentUser.name || "");
      setLastName(currentUser.lastName || "");
      setEmail(currentUser.email || "");
      setAddress(currentUser.address || "");
    }
  }, [activeSession]);

  const handleSave = async () => {
    const body = {
      fullName: userName,
      lastName: lastName,
      email: email,
      address: address,
    };

    console.log("Form Data Submitted:", body);
    onUpdateAccount(body);
  };

  const handleUpdateSuccess = (data: TAddCustomerAccountResponseData) => {
    toast.success(data.message);
  };

  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  // Update mutation hook
  const { isPending: isUpdating, onUpdateAccount } =
    useUpdateCustomerAccountMutation({
      onSuccessCallback: handleUpdateSuccess,
      onErrorCallback: handleUpdateError,
    });

    const validateEmail = (value: string) => {
      const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!regex.test(value)) {
        setError("Please enter a valid email address (e.g., abc@gmail.com)");
      } else {
        setError("");
      }
    };

  return (
    <div className="flex flex-col gap-4 2xl:gap-[1.5vw] bg-white px-4 2xl:p-[4vw] md:px-16 lg:px-28 xl:px-32 2xl:px-[8vw] py-8 2xl:py-[2vw] rounded-lg 2xl:rounded-[0.5vw] shadow-lg">
      <h2 className="text-[1.3rem] 2xl:text-[1.3vw] font-semibold text-[#AF5AD0] ">
        Edit Your Profile
      </h2>

      <div className="w-full flex flex-col gap-3 md:flex-row md:gap-6 lg:gap-12 2xl:gap-[3vw]">
        <div className="w-full md:w-[50%]">
          <InputField
            label="First Name"
            name="firstName"
            value={userName}
            onChange={(event) => setUserName(event.target.value)}
            placeholder="Enter your Name"
            labelStyle="font-medium"
          />
        </div>
        <div className="w-full md:w-[50%]">
          <InputField
            label="Last Name"
            name="lastName"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            placeholder="Enter your Last Name"
            labelStyle="font-medium"
          />
        </div>
      </div>

      <div className="w-full flex flex-col gap-3 md:flex-row md:gap-6 lg:gap-12 2xl:gap-[3vw]">
        <div className="w-full md:w-[50%]">
          <InputField
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              validateEmail(e.target.value);
            }}
            placeholder="Enter your email"
            labelStyle="font-medium"
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
        <div className="w-full md:w-[50%]">
          <InputField
            label="Address"
            name="address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Enter your Address"
            labelStyle="font-medium"
          />
        </div>
      </div>

      {/* <div className="w-full">
        <InputField
          label="Password Changes"
          name="password_change"
          placeholder="Current Password"
          labelStyle="font-medium"
        />
      </div>
      <div className="w-full">
        <InputField
          name="new_password"
          placeholder="New Password"
          labelStyle="font-medium"
        />
      </div>
      <div className="w-full">
        <InputField
          name="confirm_password"
          placeholder="Confirm New Password"
          labelStyle="font-medium"
        />
      </div> */}

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-center md:justify-end gap-4 2xl:gap-[1vw]">
        {/* <Button title="Cancel" type="button" customeclass={""} /> */}
        <Button
          title="Save Changes"
          disabled={isUpdating}
          type="button"
          variant="teal"
          onClick={handleSave}
          customeclass={""}
        />
      </div>
      <ToastContainer />
    </div>
  );
}
