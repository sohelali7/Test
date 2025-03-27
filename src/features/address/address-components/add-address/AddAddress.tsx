"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { IUpdateAddressPayload, IUpdateAddressResponseData, useAddAddressMutation, useUpdateAddressMutation } from "@/services";
import { IApiError } from "@/utils";

/**
 * Props interface for the AddAddress component.
 */
interface AddAddressModalProps {
  isOpen: boolean; // Determines if the modal is open
  onClose: () => void; // Callback function to close the modal
  addressListRefetch: () => void; // Function to refetch the address list after changes
  address?: IUpdateAddressPayload | null; // Existing address data for editing
}

/**
 * Form values structure for the address form.
 */
interface AddressFormValues {
  firstName: string;
  lastName: string;
  companyName?: string;
  streetAddress: string;
  country: string;
  state: string;
  email: string;
  phone: string;
  addressType: "Home" | "Office";
}

/**
 * AddAddress Component: Allows users to add or edit an address.
 */
export function AddAddress({ isOpen, onClose ,addressListRefetch,address  }: AddAddressModalProps) {
  const isEditMode = address?.id ? true : false; // Check if editing or adding new


  /**
   * Formik initialization for handling form state and validation.
   */
  const formik = useFormik<AddressFormValues>({
    initialValues: {
      firstName: address?.name || "",
      lastName: "",
      companyName: "",
      streetAddress: address?.address || "",
      country: "",
      state: "",
      email: "",
      phone: address?.phoneNumber || "",
      addressType: "Home",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("First name is required"),
      lastName: Yup.string().required("Last name is required"),
      streetAddress: Yup.string().required("Street address is required"),
      country: Yup.string().required("Country is required"),
      state: Yup.string().required("State is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .matches(/^\d+$/, "Phone must be numeric")
        .required("Phone number is required"),
    }),
    enableReinitialize: true, // Update form when address changes
    onSubmit: async (values) => {
      const apiData = {
        name: values.firstName,
        address: values.streetAddress,
        phoneNumber: values.phone,
        cityName: values.country,
        pincode: "453112",
      };
      if (isEditMode && address?.id) {
        await onUpdateAddress({ id: address.id, payload: apiData }); // Update existing
      } else {
        await onCreateAddress(apiData); // Add new
      }
   
    },
  });

  /**
   * Mutation to handle adding a new address.
   */
  const { onCreateAddress } = useAddAddressMutation({
    onSuccessCallback: (data) =>
      {
        alert(data.message); // Show success message
      formik.resetForm(); // Clear form fields
      addressListRefetch(); // Refetch the address list
      onClose(); // Close modal
      },
    onErrorCallback: (error: IApiError) =>
      console.error("Error saving address", error),
  });

  /**
   * Mutation to handle updating an existing address.
   */
  const { onUpdateAddress } = useUpdateAddressMutation({
    onSuccessCallback: (data: IUpdateAddressResponseData) => {
      alert(data.message);
      formik.resetForm(); // Clear form after success
      onClose();
      addressListRefetch();
    },
    onErrorCallback: (error: IApiError) => alert("Error: " + error.message),
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-55 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
        <h2 className="text-lg font-semibold mb-4">{isEditMode ? "Edit Address" : "Add Address"}</h2>
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-[1rem]">
            <div>
              <input
                name="firstName"
                placeholder="Your first name"
                className="border p-[0.5rem] rounded bg-white text-black w-full"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.firstName}
              />
              {formik.touched.firstName && formik.errors.firstName && (
                <p className="text-red-500 text-sm">
                  {formik.errors.firstName}
                </p>
              )}
            </div>

            <div>
              <input
                name="lastName"
                placeholder="Your last name"
                className="border p-[0.5rem] rounded bg-white text-black w-full"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.lastName}
              />
              {formik.touched.lastName && formik.errors.lastName && (
                <p className="text-red-500 text-sm">{formik.errors.lastName}</p>
              )}
            </div>
          </div>

          <input
            name="companyName"
            placeholder="Company name (optional)"
            className="border p-[0.5rem] rounded w-full bg-white text-black"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.companyName}
          />

          <div>
            <input
              name="streetAddress"
              placeholder="Street Address"
              className="border p-[0.5rem] rounded w-full bg-white text-black"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.streetAddress}
            />
            {formik.touched.streetAddress && formik.errors.streetAddress && (
              <p className="text-red-500 text-sm">
                {formik.errors.streetAddress}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-[1rem]">
            <div>
              <select
                name="country"
                className="border p-[0.5rem] rounded bg-white text-black w-full"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.country}
              >
                <option value="">Select Country</option>
                <option value="USA">USA</option>
                <option value="Canada">Canada</option>
              </select>
              {formik.touched.country && formik.errors.country && (
                <p className="text-red-500 text-sm">{formik.errors.country}</p>
              )}
            </div>

            <div>
              <select
                name="state"
                className="border p-[0.5rem] rounded bg-white text-black w-full"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.state}
              >
                <option value="">Select State</option>
                <option value="NY">New York</option>
                <option value="CA">California</option>
              </select>
              {formik.touched.state && formik.errors.state && (
                <p className="text-red-500 text-sm">{formik.errors.state}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[1rem]">
            <div>
              <input
                name="email"
                placeholder="Email Address"
                className="border p-[0.5rem] rounded bg-white text-black w-full"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm">{formik.errors.email}</p>
              )}
            </div>

            <div>
              <input
                name="phone"
                placeholder="Phone number"
                className="border p-[0.5rem] rounded bg-white text-black w-full"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.phone}
              />
              {formik.touched.phone && formik.errors.phone && (
                <p className="text-red-500 text-sm">{formik.errors.phone}</p>
              )}
            </div>
          </div>

          <div className="flex items-center">
            <label className="mr-4">
              <input
                type="radio"
                name="addressType"
                value="Home"
                checked={formik.values.addressType === "Home"}
                onChange={formik.handleChange}
              />{" "}
              Home
            </label>

            <label>
              <input
                type="radio"
                name="addressType"
                value="Office"
                checked={formik.values.addressType === "Office"}
                onChange={formik.handleChange}
              />{" "}
              Office
            </label>
          </div>

          <div className="flex justify-end gap-4 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 text-black rounded px-4 py-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-teal-600 text-white rounded px-4 py-2"
            >
            {isEditMode ? "Update Address" : "Add Address"} 
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
