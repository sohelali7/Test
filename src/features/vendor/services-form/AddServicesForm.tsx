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
import { useRouter } from "next/navigation";

export interface ICreateVendorServicesResponseData {
  serviceName: string;
  subCategory: boolean;
  imageUrl: string;
  subservices: {
    name: string;
    image: string;
    packages: {
      name?: string;
      description?: string;
      rating?: number;
      duration?: string;
      price?: number;
      priceType?: string;
      image?: string;
    }[];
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
    // watch,
    formState: { errors },
  } = useForm<ICreateServicesPayload>();
  const { activeSession } = useAuthStore();
  const router = useRouter();
  const [productImage, setProductImage] = useState<string>("");

  useEffect(() => {
    if (editForm && editData) {
      reset({
        serviceName: editData.serviceName,
        subCategory: editData.subCategory,
        imageUrl: editData.imageUrl,
        subservices: editData.subservices,
      });
    } else {
      reset({
        serviceName: "",
        subCategory: false,
        imageUrl:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQABqQIdskCD9BK0I81EbVfV9tTz320XvJ35A&s",
        subservices: [],
      });
    }
  }, [editForm, editData, reset]);

  const handleCreateSuccess = (data: ICreateVendorServicesResponse) => {
    toast.success(data.message);
    router.push("/vendor/services");
    reset();
  };

  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: isCreating, onCreateVendorServices } =
    useCreateVendorServicesMutation({
      onSuccessCallback: handleCreateSuccess,
      onErrorCallback: handleCreateError,
    });

  const onSubmit = (formData: ICreateServicesPayload) => {
    const payload: ICreateServicesPayload = {
      vendorId: activeSession?.user?.id || "",
      serviceName: getValues("serviceName"),
      subCategory: true,
      imageUrl: productImage,
      status: "active",
      subservices: (formData.subservices ?? []).map((sub) => ({
        name: sub.name,
        image: sub.image,
        packages: (sub.packages ?? []).map((pkg) => ({
          name: pkg.name,
          description: pkg.description,
          rating: 4.5,
          duration: pkg.duration,
          price: Number(pkg.price),
          priceType: "flat",
          image: pkg.image,
        })),
      })),
    };

    // console.log("\u{1F50D} Payload to be submitted:", payload);
    onCreateVendorServices(payload);
  };

  const handleSetProductImage = (value: string) => {
    setProductImage(value);
  };

  const handleSubSeriveImage = (value: string, index: number) => {
    setValue(`subservices.${index}.image`, value);
  };

  const handleSetPackageImage = (
    value: string,
    subIndex: number,
    pkgIndex: number
  ) => {
    setValue(`subservices.${subIndex}.packages.${pkgIndex}.image`, value);
  };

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
          browserImage={handleSetProductImage}
          register={register}
          setValue={setValue}
          errors={errors}
        />
      </div>

      <div className="my-2">
        <SubService
          browserSubServiceImage={handleSubSeriveImage}
          register={register}
          setValue={setValue}
          errors={errors}
        />
      </div>

      <div className="my-2 space-y-4">
        <AddPackages
          register={register}
          errors={errors}
          browserPackagesImage={(image, subIndex, pkgIndex) => {
            handleSetPackageImage(image, subIndex, pkgIndex);
          }}
        />
      </div>
    </div>
  );
}
