"use client";

import { Button, InputField } from "@/components";
import {
  TAddCustomerAccountResponseData,
  useAuthStore,
  useUpdateCustomerAccountMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useEffect, useState } from "react";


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

  const { activeSession } = useAuthStore();

  useEffect(() => {
    if (activeSession?.user) {
      const currentUser = activeSession.user;
      setUserName(currentUser.name || "");
      setLastName(currentUser.name || "");
      setEmail(currentUser.email || "");
      setAddress(currentUser.address || "");
    
    }
      console.log("Current User Data ----------->:", activeSession);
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
    console.log("Update Successful:", data);
  };

  const handleUpdateError = (error: IApiError) => {
    console.error("Update Error:", error);
  };

  // Update mutation hook
  const { isPending: isUpdating, onUpdateAccount } =
    useUpdateCustomerAccountMutation({
      onSuccessCallback: handleUpdateSuccess,
      onErrorCallback: handleUpdateError,
    });

  return (
    <div className="bg-white px-4 md:px-16 py-8 md:py-16 rounded-lg shadow-md">
      <h2 className="text-lg 2xl:text-2xl font-semibold text-purple-700 mb-4">
        Edit Your Profile
      </h2>

      {/* First Name & Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <InputField
            label="First Name"
            name="firstName"
            value={userName}
            onChange={(event) => setUserName(event.target.value)}
            placeholder="John"
            labelStyle="font-semibold"
          />
        </div>
        <div>
          <InputField
            label="Last Name"
            name="lastName"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            placeholder="Doe"
            labelStyle="font-semibold"
          />
        </div>
      </div>

      {/* Email & Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
        <div>
          <InputField
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="example@gmail.com"
            labelStyle="font-semibold"
          />
        </div>
        <div>
          <InputField
            label="Address"
            name="address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="123 Main St, City"
            labelStyle="font-semibold"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-center md:justify-end mt-6 gap-4">
        <Button title="Cancel" type="button" customeclass={""} />
        <Button
          title="Save Changes"
          disabled={isUpdating}
          type="button"
          variant="teal"
          onClick={handleSave} customeclass={""}        />
      </div>
    </div>
  );
}
