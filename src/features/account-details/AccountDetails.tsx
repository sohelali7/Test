"use client";

import { InputField, VendorHeadingTitle } from "@/components";
import { ImageRegistry } from "@/constants";
import { useUploadImagesToS3Mutation, useVendorGetAccountQuery } from "@/services";
import { useUpdateVendorAccountMutation } from "@/services/apis/clients/community-client/query-hooks/useUpdateVendorAccountMutation";
import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { FaCamera } from "react-icons/fa";
import { toast } from "react-toastify";

/**
 * AccountDetails Component
 *
 * This component displays and allows the user to update their account details.
 * It fetches account information using `useVendorGetAccountQuery` and updates it using `useUpdateVendorAccountMutation`.
 *
 * @returns {JSX.Element} The rendered AccountDetails component.
 */

export function AccountDetails() {
  // const { activeSession } = useAuthStore();
  const { isError, isLoading, data } = useVendorGetAccountQuery();
  const { isPending, onUpdateAccount } = useUpdateVendorAccountMutation({
    onSuccessCallback: (data) => {
      toast.success( data.message || "Account updated successfully!");
    },
    onErrorCallback: () => {
      toast.error("Failed to update account.");
    },
  });

  // State variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [profileImage, setProfileImage] = useState<string | StaticImageData>(
    ""
  );
  const [selectedImage, setSelectedImage] = useState<string>("");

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

  // Populate form fields with fetched data
  useEffect(() => {
    if (data) {
      setName(data.name || "");
      setEmail(data.email || "");
      setAddress(data.address || "");
      setMobile(data.phoneNumber || "");
    setProfileImage(data?.photo || ImageRegistry.profile);
   
    }
  }, [data]);

 

  const handleUpdateClick = () => {
    if (!name || !email || !address) {
      toast.warning("Please fill all required fields.");
      return;
    }

  const body = {
    name,
    email,
    address,
    mobile,
    photo:
      selectedImage ||
      (typeof profileImage === "string" ? profileImage : profileImage.src),
  };

    onUpdateAccount(body);
  };

  if (isLoading) return <p>Loading account details...</p>;
  if (isError) return <p>Error fetching account details.</p>;

console.log("ppppp---->>>",data)
  
  return (
    <div className="px-4 md:px-10 xl:px-[4vw] py-2 lg:py-[2vw] bg-[#f8f7fa]">
      <VendorHeadingTitle
        title="Account"
        breadcrumbs={[{ label: "Dashboard", href: "#" }, { label: "Account" }]}
        showButton
        onClick={handleUpdateClick}
        buttonTitle="Save"
        disabled={isPending}
      />
      <div className="shadow-lg rounded-lg bg-white p-[2rem] 2xl:p-[2vw]">
        <h2 className="text-[1.3rem] 2xl:text-[1.3vw] font-semibold mb-4">
          General Information
        </h2>

        <div className="flex flex-col items-center mb-4 relative">
          <div className="w-[6rem] h-[6rem] 2xl:w-[6vw] 2xl:h-[6vw] border-dashed border border-gray-400 p-[0.5rem] bg-gray-100 rounded-full flex items-center justify-center relative">
            <Image
              src={
                selectedImage ||
                (typeof profileImage === "string"
                  ? profileImage
                  : profileImage.src)
              }
              alt="Profile"
              width={100}
              height={100}
              className="w-full h-full object-contain rounded-full"
            />

            <label className="absolute bottom-0 right-0 bg-white p-1 rounded-full cursor-pointer">
              <FaCamera className="text-purple-500 w-5 h-4 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>
        </div>

        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Full Name
          </label>
          <InputField
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            name="fullName"
            className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-0 focus:outline-none  text-[1rem] 2xl:text-[1vw]"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
              Email
            </label>
            <InputField
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              name="email"
              className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-0 text-[1rem] 2xl:text-[1vw]"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
              Mobile
            </label>
            <InputField
              type="mobile"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              name="mobile"
              className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-0 text-[1rem] 2xl:text-[1vw]"
              placeholder="Enter your mobile"
              required
              minLength={7}
              maxLength={12}
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Address
          </label>
          <textarea
            name="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-0 text-[1rem] 2xl:text-[1vw]"
            placeholder="Enter your address"
            required
          />
        </div>
      </div>
    </div>
  );
}
