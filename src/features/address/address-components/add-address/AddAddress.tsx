"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import {
  IUpdateAddressPayload,
  IUpdateAddressResponseData,
  useAddAddressMutation,
  useUpdateAddressMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";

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
export function AddAddress({
  isOpen,
  onClose,
  addressListRefetch,
  address,
}: AddAddressModalProps) {
  const isEditMode = address?.id ? true : false; // Check if editing or adding new

  /**
   * Formik initialization for handling form state and validation.
   */
  const formik = useFormik<AddressFormValues>({
    initialValues: {
      firstName: address?.firstName || "",
      lastName: address?.lastName || "",
      companyName: address?.companyName || "",
      streetAddress: address?.streetAddress || "",
      country: address?.country || "",
      state: address?.state || "",
      email: address?.email || "",
      phone: address?.phone || "",
      addressType: address?.addressType || "Home",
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
    enableReinitialize: true,
    onSubmit: (values) => {
      const body = {
        firstName: values.firstName,
        lastName: values.lastName,
        companyName: values.companyName,
        streetAddress: values.streetAddress,
        country: values.country,
        state: values.state,
        phone: values.phone,
        addressType: values.addressType,
        email: values.email,
      };
      if (isEditMode && address?.id) {
        onUpdateAddress({ id: address.id, payload: body });
      } else {
        onCreateAddress(body);
      }
    },
  });

  /**
   * Mutation to handle adding a new address.
   */
  const { onCreateAddress } = useAddAddressMutation({
    onSuccessCallback: (data) => {
      toast.success(data.message); // Show success message
      formik.resetForm(); // Clear form fields
      addressListRefetch(); // Refetch the address list
      onClose(); // Close modal
    },
    onErrorCallback: (error: IApiError) =>
      toast.error(error.message),
    
  });

  /**
   * Mutation to handle updating an existing address.
   */
  const { onUpdateAddress } = useUpdateAddressMutation({
    onSuccessCallback: (data: IUpdateAddressResponseData) => {
      toast.success(data.message);
      formik.resetForm(); // Clear form after success
      onClose();
      addressListRefetch();
    },
    onErrorCallback: (error: IApiError) => toast.error(error.message),
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-55 flex items-center justify-center p-4 2xl:p-[4vw] z-[9999]">
      <div className="bg-white p-6 2xl:p-[1.5vw] rounded-lg 2xl:rounded-[0.5vw] shadow-lg w-full max-w-3xl 2xl:max-w-[72vw] h-[33rem] 2xl:h-[33vw] overflow-y-auto ">
        <h2 className="text-lg 2xl:text-[1.125vw] font-semibold 2xl:font-bold mb-4 2xl:mb-[1vw]">
          {isEditMode ? "Edit Address" : "Add Address"}
        </h2>
        <form
          onSubmit={formik.handleSubmit}
          className="flex flex-col gap-4 2xl:gap-[1vw]"
        >
          <div className=" flex flex-col sm:grid sm:grid-cols-3 gap-[1rem] 2xl:gap-[1vw]">
            <div>
              <div className="flex flex-col gap-1 2xl:gap-[0.25vw]">
                <h2 className="text-[1rem] 2xl:text-[1vw]">First name</h2>
                <input
                  name="firstName"
                  placeholder="Your first name"
                  className="border p-[0.5rem] 2xl:text-[1vw] rounded 2xl:rounded-[0.25vw] bg-white text-black w-full  focus:outline-none focus:ring-0 focus:border-gray-300"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.firstName}
                />
                {formik.touched.firstName && formik.errors.firstName && (
                  <p className="text-red-500 text-[1rem] 2xl:text-[1vw]">
                    {formik.errors.firstName}
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className=" flex flex-col gap-1 2xl:gap-[0.25vw]">
                <h2 className="text-[1rem] 2xl:text-[1vw]">Last name</h2>
                <input
                  name="lastName"
                  placeholder="Your last name"
                  className="border p-[0.5rem] rounded 2xl:text-[1vw] bg-white text-black w-full  focus:outline-none focus:ring-0 focus:border-gray-300"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.lastName}
                />
                {formik.touched.lastName && formik.errors.lastName && (
                  <p className="text-red-500 text-[1rem] 2xl:text-[1vw]">
                    {formik.errors.lastName}
                  </p>
                )}
              </div>
            </div>
            <div className=" flex flex-col gap-1 2xl:gap-[0.25vw]">
              <h2 className="text-[1rem] 2xl:text-[1vw]">
                Company Name (optional)
              </h2>
              <input
                name="companyName"
                placeholder="Company name "
                className="border p-[0.5rem] rounded w-full 2xl:text-[1vw] bg-white text-black  focus:outline-none focus:ring-0 focus:border-gray-300"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.companyName}
              />
            </div>
          </div>
          <div>
            <div className="grid grid-row-3 sm:flex sm:flex-col gap-2 2xl:gap-[0.25vw]">
              <h2 className="text-[1rem] 2xl:text-[1vw]">Street Address</h2>
              <input
                name="streetAddress"
                placeholder="Email"
                className="border p-[0.5rem] 2xl:p-[0.5vw] 2xl:text-[1vw] rounded w-full bg-white text-black  focus:outline-none focus:ring-0 focus:border-gray-300"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.streetAddress}
              />
              {formik.touched.streetAddress && formik.errors.streetAddress && (
                <p className="text-red-500 text-[1rem] 2xl:text-[1vw]">
                  {formik.errors.streetAddress}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-[1rem] 2xl:gap-[1vw] w-full">
            {/* Country/Region */}
            <div className="flex-1">
              <div className="flex flex-col gap-1 2xl:gap-[0.25vw] w-full">
                <h2 className="text-[1rem] 2xl:text-[1vw]">Country/Region</h2>
                <select
                  name="country"
                  className="border p-[0.5rem] rounded 2xl:text-[1vw] bg-white text-black w-full  focus:outline-none focus:ring-0 focus:border-gray-300"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.country}
                >
                  <option value="">Select</option>
                  <option value="USA">Dubai</option>
                </select>
                {formik.touched.country && formik.errors.country && (
                  <p className="text-red-500 text-[1rem] 2xl:text-[1vw]">
                    {formik.errors.country}
                  </p>
                )}
              </div>
            </div>

            {/* States */}
            <div className="flex-1">
              <div className="flex flex-col gap-1 2xl:gap-[0.25vw] w-full">
                <h2 className="text-[1rem] 2xl:text-[1vw]">States</h2>
                <select
                  name="state"
                  className="border p-[0.5rem] rounded 2xl:text-[1vw] bg-white text-black w-full  focus:outline-none focus:ring-0 focus:border-gray-300"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.state}
                >
                  <option value="">Select State</option>
                  <option value="NY">New York</option>
                  <option value="CA">California</option>
                </select>
                {formik.touched.state && formik.errors.state && (
                  <p className="text-red-500 text-[1rem] 2xl:text-[1vw]">
                    {formik.errors.state}
                  </p>
                )}
              </div>
            </div>

            {/* Company Name */}
            <div className="flex-1">
              <div className="flex flex-col gap-1 2xl:gap-[0.25vw] w-full">
                <h1 className="text-[1rem] 2xl:text-[1vw]">
                  Company Name (optional)
                </h1>
                <input
                  name="companyName"
                  placeholder="Company Name"
                  className="border p-[0.5rem] rounded w-full bg-white text-black text-[1rem] 2xl:text-[0.9vw]  focus:outline-none focus:ring-0 focus:border-gray-300"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.companyName}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:grid sm:grid-cols-2 gap-[1rem]">
            <div>
              <div className="flex flex-col gap-1 2xl:gap-[0.25vw]">
                <h2 className="text-[1rem] 2xl:text-[1vw]">Email</h2>
                <input
                  name="email"
                  placeholder="Email Address"
                  className="border p-[0.5rem] rounded 2xl:rounded-[0.25vw] 2xl:text-[1vw] bg-white text-black w-full focus:outline-none focus:ring-0 focus:border-gray-300"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                />
                {formik.touched.email && formik.errors.email && (
                  <p className="text-red-500 text-[1rem] 2xl:text-[1vw]">
                    {formik.errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className="flex flex-col gap-1 2xl:gap-[0.25vw]">
                <h2 className="text-[1rem] 2xl:text-[1vw]">Phone</h2>
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone number"
                  className="border p-[0.5rem] rounded 2xl:text-[1vw] bg-white text-black w-full focus:outline-none focus:ring-0 focus:border-gray-300"
                  onChange={(e) => {
                    const onlyNumbers = e.target.value.replace(/\D/g, ""); 
                    formik.setFieldValue("phone", onlyNumbers.slice(0, 10)); 
                  }}
                  onBlur={formik.handleBlur}
                  value={formik.values.phone}
                />

                {formik.touched.phone && formik.errors.phone && (
                  <p className="text-red-500 text-[1rem] 2xl:text-[1vw]">
                    {formik.errors.phone}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 2xl:gap-[1rem]">
            <label className="flex gap-1 2xl:gap-[0.25vw] 2xl:text-[1vw]">
              <input
                type="radio"
                name="addressType"
                value="Home"
                checked={formik.values.addressType === "Home"}
                onChange={formik.handleChange}
              />{" "}
              Home
            </label>

            <label className=" flex gap-1 2xl:gap-[0.25vw] 2xl:text-[1vw]">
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

          <div className="flex justify-end gap-4 2xl:gap-[1vw] pt-10 2xl:pt-[2.5vw]">
            <button
              type="button"
              onClick={onClose}
              className="bg-mediumgray text-black rounded px-4 2xl:px-[1vw] 2xl:text-[1.125vw] py-2 2xl:py-[0.5vw]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-skyBlue text-white rounded px-4 2xl:px-[1vw] 2xl:text-[1.125vw] py-2 2xl:py-[0.5vw] "
            >
              {isEditMode ? "Update Address" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
