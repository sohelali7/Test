"use client";
import { Dropdown, InputField, VendorHeadingTitle } from "@/components";
import { IPostAddVendorUserResponsePayload, useAddVendorAndUserMutation } from "@/services";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { FaCamera } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useState } from "react";


//  Add Users Component
export function AddUser() {
  const paramId = useSearchParams().get("selected") as string;
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [status, setStatus] = useState("");

const {
  register,
  handleSubmit,
  // formState: { errors },
  watch,
} = useForm<IPostAddVendorUserResponsePayload>({
  defaultValues: {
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


  const handleDropdownSelect = (value:string) =>{
    setStatus(value)
  }

  const handleSuccessCallback = () => {
    // handle success
  };
  const handleErrorCallback = () => {
    // handle error
  };

  const { onCreateAdminAddVendorUser } = useAddVendorAndUserMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });

  const handleOnSubmit = (data: IPostAddVendorUserResponsePayload) => {
    const payload = {
      ...data,
      status,
      role: paramId,
      profileImage: selectedImage,
    };

    // Use mutation function to submit data
    onCreateAdminAddVendorUser(payload);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedImage(e.target.files[0]);
    }
  };

  return (
    <div className="px-4 md:px-10 xl:px-[4vw] py-2 lg:py-[2vw] bg-[#f8f7fa]">
      <VendorHeadingTitle
        title="Add Seller"
        breadcrumbs={[
          { label: "Dashboard", href: "/admin/dashboard" },
          { label: "Add Seller" },
        ]}
        showButton
        buttonTitle="Save"
        onClick={handleSubmit(handleOnSubmit)}
      />

      <div className="shadow-lg rounded-lg bg-white p-[2rem] 2xl:p-[2vw]">
        <h2 className="text-[1.3rem] 2xl:text-[1.3vw] font-semibold mb-6">
          General Information
        </h2>

        <div className="flex flex-col items-center mb-8">
          <div className="w-[6rem] h-[6rem] border-dashed border border-gray-400 p-2 bg-gray-100 rounded-full flex items-center justify-center relative">
            {selectedImage ? (
              <Image
                src={URL.createObjectURL(selectedImage)}
                alt="Profile"
                width={100}
                height={100}
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <span className="text-gray-400">No Image</span>
            )}
            <label className="absolute bottom-0 right-0 bg-white p-1 rounded-full cursor-pointer shadow-md">
              <FaCamera size={20} className="text-purple-500" />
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
            <label className="block text-gray-600">Full Name</label>
            <InputField
              type="text"
              {...register("fullName", { required: true })}
              placeholder="Enter your full name"
            />
          </div>

          {paramId !== "Customer" && (
            <div>
              <label className="block text-gray-600">Store Name</label>
              <InputField
                type="text"
                {...register("storeName", { required: true })}
                placeholder="Enter Store Name"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-gray-600">Email</label>
            <InputField
              type="email"
              {...register("email", { required: true })}
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-gray-600">Mobile</label>
            <InputField
              type="tel"
              {...register("phoneNumber", { required: true })}
              placeholder="Enter your mobile number"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-gray-600">Password</label>
            <InputField
              type="password"
              {...register("password", { required: true })}
              placeholder="Enter your Password"
            />
          </div>
          <div>
            <label className="block text-gray-600">Confirm Password</label>
            <InputField
              type="password"
              {...register("confirmPassword", {
                required: true,
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              placeholder="Enter your Confirm Password"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-gray-600">Address</label>
          <textarea
            {...register("address", { required: true })}
            className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-2 focus:ring-purple-500"
            placeholder="Enter your address"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-600">Status</label>
            <Dropdown
              options={["Active", "In Active"]}
              onSelect={handleDropdownSelect}

              placeholder="Select Status"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
