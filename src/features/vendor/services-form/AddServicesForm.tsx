"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { VendorHeadingTitle } from "@/components";
import { AddPackages, GeneralInformation, SubService } from "./components";
import { toast } from "react-toastify";
import { IApiError } from "@/utils";
import {
  ICreateServicesPayload,
  ICreateVendorServicesResponse,
  useAuthStore,
  useCreateVendorServicesMutation,
} from "@/services";

export interface ICreateVendorServicesResponseData {
  serviceName: string;
  subCategory: boolean;
  imageUrl: string;
  subservices: {
    name: string;
    image: string;
  }[];
  packages: {
    name: string;
    description: string;
    rating: number;
    duration: string;
    price: number;
    priceType: string;
    image: string;
  }[];
}

interface IAddServicesProps {
  editForm: boolean;
  editData?: ICreateVendorServicesResponseData;
}

export function AddServicesForm({ editForm, editData }: IAddServicesProps) {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    getValues,
    formState: { errors },
  } = useForm<ICreateServicesPayload>();
const {activeSession} = useAuthStore()
  const [productImage, setProductImage] = useState<string>('')
  const [, setSubSeriveImage] = useState<string>('')
  // const [packageImage, setPackageImage] = useState<string>('')
  const [packageImage] = useState<string>('')

  useEffect(() => {
    if (editForm && editData) {
      // EDIT MODE: Load existing data
      reset({
        serviceName: editData.serviceName,
        subCategory: editData.subCategory,
        imageUrl: editData.imageUrl,
        subservices: editData.subservices,
        packages: editData.packages,
      });
    } else {
      // ADD MODE: Reset to empty form
      reset({
        serviceName: "",
        subCategory: false,
        imageUrl:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQABqQIdskCD9BK0I81EbVfV9tTz320XvJ35A&s",
        subservices: [],
        packages: [
          {
            name: "",
            description: "",
            rating: 0,
            duration: "",
            price: 0,
            priceType: "",
            image: "",
          },
        ],
      });
    }
  }, [editForm, editData, reset]);

  /**
   * Handle successful inventory creation.
   *
   * @param {TVendorInventoryResponseData} data - The response data after successful creation.
   */
  const handleCreateSuccess = (data: ICreateVendorServicesResponse) => {
    toast.success(data.message);
    // onreset(); // Reset form after success
    
  };

  /**
   * Handle inventory creation error.
   *
   * @param {IApiError} error - The error response from the API.
   */
  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  // Create inventory mutation
  const { isPending: isCreating, onCreateVendorServices } =
    useCreateVendorServicesMutation({
      onSuccessCallback: handleCreateSuccess,
      onErrorCallback: handleCreateError,
    });

  const onSubmit = (formData: ICreateServicesPayload) => {
    const payload: ICreateServicesPayload = {
      vendorId: activeSession?.user?.id || "", // dynamically insert vendor id
      serviceName: getValues("serviceName"),
      subCategory: true, // ✅ must be string not boolean
      imageUrl: productImage,
      status: "active", // ✅ required field, update based on your logic
      subservices: (formData.subservices ?? []).map((sub) => ({
        name: sub.name,
        image: sub.image,
        packages: (formData.packages ?? []).map((pkg) => ({
          name: pkg.name,
          description: pkg.description,
          rating: 4.5,
          duration: pkg.duration,
          price: Number(pkg.price),
          priceType: "flat",
          image: packageImage,
        })),
      })),
    };
    
    if (editForm && editData) {
      // 👇 Edit mode: update existing service
      // onUpdateVendorServices({ id: editData.id, payload });
    } else {
      // 👇 Add mode: create new service
      onCreateVendorServices(payload);
    }
  };

  const handleSetProductImage=(value:string)=>{
    setProductImage(value)
  }
  const handleSubSeriveImage=(value:string)=>{
    setSubSeriveImage(value)
  }
  // const handleSetPackageImage=(value:string)=>{
  //   setPackageImage(value)
  // }

  return (
    <div className="bg-gray-200 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title="Add Service"
        breadcrumbs={[
          { label: "Dashboard", href: "/vendor" },
          { label: "Add Service" },
        ]}
        showButton={true}
        buttonTitle="Save"
        onClick={handleSubmit(onSubmit)}
        disabled={isCreating}
      />

      <div className="my-2">
        <GeneralInformation
          browserImage={(image: string) => handleSetProductImage(image)}
          register={register}
          setValue={setValue}
          errors={errors}
        />
      </div>
      <div className="my-2">
        <SubService
          browserSubServiceImage={(image: string) =>
            handleSubSeriveImage(image)
          }
          register={register}
          setValue={setValue}
          errors={errors}
        />
      </div>

      <div className="my-2">
        <AddPackages
          browserPackagesImage={(image: string) =>
            handleSubSeriveImage(image)
          }
          register={register}
          setValue={setValue}
          errors={errors}
        />
      </div>
    </div>
  );
}
