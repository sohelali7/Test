"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { VendorHeadingTitle } from "@/components";
import { GeneralInformation, SubService } from "./components";
import { toast } from "react-toastify";
import { IApiError } from "@/utils";
import {
  ICreateServicesPayload,
  ICreateVendorServicesResponse,
  IUpdateVendorServiceResponseData,
  useAuthStore,
  useCreateVendorServicesMutation,
  useUpdateVendorServicesMutation,
} from "@/services";
import { useRouter } from "next/navigation";

export interface ICreateVendorServicesResponseData {
  id?: string;
  serviceName: string;
  subCategory: boolean;
  imageUrl: string;
  subservices: {
    id?: string;
    name: string;
    image: string;
    packages: {
      id?: string;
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
    control,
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
        subservices: [
          {
            name: "",
            image: "",
            packages: [
              {
                name: "",
                description: "",
                rating: 0,
                duration: "",
                price: 0,
                priceType: "flat",
                image: "",
              },
            ],
          },
        ],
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

  const handleUpdateSuccess = (data: IUpdateVendorServiceResponseData) => {
    toast.success(data.message);
    router.push("/vendor/services");
    reset();
  };

  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending: isUpdate, onUpdateServices } =
    useUpdateVendorServicesMutation({
      onSuccessCallback: handleUpdateSuccess,
      onErrorCallback: handleUpdateError,
    });
  const onSubmit = (formData: ICreateServicesPayload) => {
    const formStatus = getValues("status");
    const payload: ICreateServicesPayload = {
      vendorId: activeSession?.user?.id || "",
      serviceName: getValues("serviceName"),
      subCategory: getValues("subCategory"),
      imageUrl: productImage,
      status: formStatus,
      subservices: (formData.subservices ?? []).map((sub) => ({
        id: editData?.subservices[0].id as string,
        name: sub.name,
        image: sub.image,
        packages: (sub.packages ?? []).map((pkg) => ({
          id: editData?.subservices[0].packages[0].id as string,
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
    if (editData) {
      // console.log("payload", { id: editData.id as string, payload });

      onUpdateServices({ id: editData.id as string, payload });
    } else {
      // console.log("payload", payload);
      onCreateVendorServices(payload);
    }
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
  // console.log("editData?.imageUrl", editData?.imageUrl);
  return (
    <div className="bg-gray-200 px-4 md:px-10 xl:px-[5vw] py-2 lg:py-[3vw]">
      <VendorHeadingTitle
        title={editData ? "Update Service" : "Add Service"}
        breadcrumbs={[
          { label: "Dashboard", href: "/vendor" },
          { label: "Add Service" },
        ]}
        showButton={true}
        buttonTitle={editData ? "update" : "Save"}
        onClick={handleSubmit(onSubmit)}
        disabled={editData ? isUpdate : isCreating}
      />

      <div className="my-2">
        <GeneralInformation
          showImage={editData ? editData?.imageUrl : ""}
          browserImage={handleSetProductImage}
          register={register}
          setValue={setValue}
          errors={errors}
        />
      </div>

      <div className="my-2">
        <SubService
          register={register}
          control={control}
          errors={errors}
          setValue={setValue}
          getValues={getValues} // yeh zarur bhejo
          browserSubServiceImage={handleSubSeriveImage}
          browserPackagesImage={handleSetPackageImage}
        />
      </div>
    </div>
  );
}
