"use client";
import { Dropdown, InputField, VendorHeadingTitle } from "@/components";
import {
  IAddVendorCustomerListResponse,
  IPostAddVendorUserResponsePayload,
  TAddVendorCustomerListResponseData,
  TAddVendorUserResponseData,
  TAdminAddUserResponseData,
  TAdminCustomerListResponseData,
  useAddVendorAndUserMutation,
  useUpdateVendorCustomerListMutation,
  useUploadImagesToS3Mutation,
} from "@/services";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { FaCamera } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { IApiError } from "@/utils";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export function AddUser({
  editData,
}: {
  editData?: TAdminAddUserResponseData;
}) {
  const paramId = useSearchParams().get("selected") as string;
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [isFormInitialized, setIsFormInitialized] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<IPostAddVendorUserResponsePayload>({
    defaultValues: {
      name: "",
      fullName: "",
      storeName: "",
      email: "",
      phoneNumber: "",
      address: "",
      photo: "",
      status: "",
      password: "",
      confirmPassword: "",
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = form;
  const router = useRouter();

  // Initialize form with edit data + set selected image from URL
  useEffect(() => {
    if (editData && !isFormInitialized) {
      reset({
        fullName: editData.fullName,
        storeName: editData.storeName,
        email: editData.email,
        phoneNumber: editData.phoneNumber,
        address: editData.address,
        photo: editData.photo,
        status: editData.status,
        password: "",
        confirmPassword: "",
      });

      if (editData.photo) {
        setSelectedImage(editData.photo);
        setIsFormInitialized(true);
      } else {
        setIsFormInitialized(true);
      }
    }
  }, [editData, isFormInitialized, reset]);

  const handleDropdownSelect = (value: string) => {
    let status = "";
    if (value === "Active") status = "Active";
    if (value === "In Active") status = "inActive";
    setValue("status", status);
  };

  // const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.files && e.target.files.length > 0) {
  //     setSelectedImage(e.target.files[0]);
  //   }
  // };

  const handleSuccessCallback = (data: TAddVendorUserResponseData[]) => {
    toast.success(data[0]?.message || "created successfully");
    router.push("/admin/manage-users");
  };

  const handleErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const handleUpdateSuccessCallback = (
    data:
      | TAddVendorCustomerListResponseData
      | IAddVendorCustomerListResponse
      | TAdminCustomerListResponseData
  ) => {
    if ("message" in data) {
      toast.success(data.message || "Updated successfully");
      router.push("/admin/manage-users");
    } else {
      toast.success("Updated successfully");
    }
  };

  const handleUpdateErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onCreateAdminAddVendorUser } = useAddVendorAndUserMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });

  const { onUpdateVendorCustomerList } = useUpdateVendorCustomerListMutation({
    onSuccessCallback: handleUpdateSuccessCallback,
    onErrorCallback: handleUpdateErrorCallback,
  });

  const handleOnSubmit = (data: IPostAddVendorUserResponsePayload) => {
    let vendorPayload = {};
    if (editData) {
      vendorPayload = {
        fullName: data.fullName,
        storeName: data?.storeName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        address: data.address,
        status: data.status,
        photo: selectedImage ? selectedImage : editData?.photo || "",
      };
    } else {
      vendorPayload = {
        fullName: data.fullName,
        storeName: data?.storeName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        address: data.address,
        status: data.status,
        password: data.password,
        photo: selectedImage ? selectedImage : data?.photo || "",
      };
    }

    let customerPayload = {};
    if (editData) {
      customerPayload = {
        fullName: data.fullName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        address: data.address,
        status: data.status,
        password: data.password,
        photo: selectedImage ? selectedImage : editData?.photo || "",
      };
    } else {
      customerPayload = {
        fullName: data.fullName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        address: data.address,
        status: data.status,
        password: data.password,
        photo: selectedImage ? selectedImage : data?.photo || "",
      };
    }

    const payload = paramId === "Customer" ? customerPayload : vendorPayload;
    if (!payload) {
      return;
    }
    if (editData) {
      onUpdateVendorCustomerList({ id: editData.id, payload });
    } else {
      onCreateAdminAddVendorUser(payload);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];

      if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file.");
        return;
      }

      if (file.size > 1 * 1024 * 1024) {
        alert(
          "File size exceeds the 1MB limit. Please select a smaller image."
        );
        return;
      }

      const formData = new FormData();
      formData.append("gallery", file);

      onUploadImages(formData);
    }
  };

  const { onUploadImages } = useUploadImagesToS3Mutation({
    onSuccessCallback: (uploadedUrls) => {
      setSelectedImage(uploadedUrls[0]);
    },
    onErrorCallback: (err) => {
      console.error("Error uploading images:", err.message);
    },
  });

  return (
    <div className="px-4 md:px-10 xl:px-[4vw] py-2 lg:py-[2vw] bg-[#f8f7fa]">
      <VendorHeadingTitle
        title={editData ? "Edit Seller" : paramId === "Customer" ? "Add Customer" : "Add Vendor"}
        breadcrumbs={[
          { label: "Dashboard", href: "/admin/dashboard" },
          { label: editData ? "Edit Seller" : paramId === "Customer" ? "Add Customer" : "Add Vendor"},
        ]}
        showButton
        buttonTitle={editData ? "Update" : "Save"}
        onClick={handleSubmit(handleOnSubmit)}
      />

      <div className="shadow-lg rounded-lg bg-white p-[2rem] 2xl:p-[2vw]">
        <h2 className="text-[1.3rem] 2xl:text-[1.3vw] font-semibold mb-6">
          General Information
        </h2>

        <div className="flex flex-col items-center mb-8 ">
          <div
            className="w-[8rem] h-[8rem] 2xl:w-[8vw] 2xl:h-[8vw] border-dashed 
          border border-gray-400 p-2 bg-gray-100 rounded-full flex items-center 
          justify-center relative"
          >
            {selectedImage.includes("https") ? (
              <Image
                src={selectedImage}
                alt="Profile"
                width={100}
                height={100}
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <span className="text-gray-400 2xl:text-2xl">No Image</span>
            )}
            <label className="absolute bottom-0 right-0 2xl:bottom-[0.5vw] bg-white p-1 2xl:p-[0.5vw] rounded-full cursor-pointer shadow-md">
              <FaCamera className="text-purple-500 w-6 h-6 2xl:w-[1.2vw] 2xl:h-[1.2vw]" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <InputField
              label="Full Name"
              type="text"
              {...register("fullName", { required: "Full Name is required" })}
              error={errors.fullName?.message?.toString()}
              placeholder="Enter your full name"
            />
          </div>

          {editData?.role === "user" || paramId === "Customer" ? null : (
            <div>
              {/* <label className="block text-gray-600">Store Name</label> */}
              <InputField
                label="Store Name"
                type="text"
                {...register("storeName", {
                  required: "Store Name is required",
                })}
                error={errors.storeName?.message?.toString()}
                placeholder="Enter Store Name"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            {/* <label className="block text-gray-600">Email</label> */}
            <InputField
              label="Email"
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                  message: "Please enter a valid email address",
                },
              })}
              error={errors.email?.message?.toString()}
              placeholder="Enter your email"
            />
          </div>
          <div>
            {/* <label className="block text-gray-600">Mobile</label> */}
            <InputField
              label="Mobile"
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              {...register("phoneNumber", {
                required: "Mobile is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit mobile number",
                },
              })}
              error={errors.phoneNumber?.message?.toString()}
              placeholder="Enter your mobile number"
              min={10}
              max={10}
            />
          </div>
        </div>

        {editData ? null : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Password */}
            <InputField
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              {...register("password", {
                required: "Password is required",
                pattern: {
                  value:
                    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,15}$/,
                  message:
                    "Password must be 10-15 characters, include at least 1 letter, 1 number, and 1 special character",
                },
              })}
              error={errors.password?.message?.toString()}
              righticon={
                showPassword ? (
                  <AiOutlineEye className="text-[1.5rem] 2xl:text-[1.5vw]" />
                ) : (
                  <AiOutlineEyeInvisible className="text-[1.5rem] 2xl:text-[1.5vw]" />
                )
              }
              onButtonChange={() => setShowPassword((prev) => !prev)}
            />

            {/* Confirm Password */}
            <InputField
              label="Confirm Password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Enter Password"
              {...register("confirmPassword", {
                required: "Confirm Password is required",
                pattern: {
                  value:
                    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,15}$/,
                  message:
                    "Password must be 10-15 characters, include at least 1 letter, 1 number, and 1 special character",
                },
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              error={errors.confirmPassword?.message?.toString()}
              righticon={
                showConfirmPassword ? (
                  <AiOutlineEye className="text-[1.5rem] 2xl:text-[1.5vw]" />
                ) : (
                  <AiOutlineEyeInvisible className="text-[1.5rem] 2xl:text-[1.5vw]" />
                )
              }
              onButtonChange={() => setShowConfirmPassword((prev) => !prev)}
            />
          </div>
        )}

        <div className="mb-6">
          <label className="block text-black text-[1rem] 2xl:text-[1.1vw]">
            Address
          </label>
          <textarea
            {...register("address", { required: true })}
            className="w-full 2xl:h-[7vw] bg-gray-100 mt-1 p-2 2xl:p-4 2xl:text-[1.1vw] rounded-lg focus:ring2  border-none outline-none"
            placeholder="Enter your address"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-black text-[1rem] 2xl:text-[1.1vw]">
              Status
            </label>
            <Dropdown
              options={["Active", "Inactive"]}
              onSelect={handleDropdownSelect}
              placeholder="Select Status"
              selected={
                watch("status") === "Active"
                  ? "Active"
                  : watch("status") === "Inactive"
                  ? "Inactive"
                  : ""
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
