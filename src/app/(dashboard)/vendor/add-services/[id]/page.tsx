"use client";

import { AddServicesForm } from "@/features/vendor/services-form";
import {
  ICreateVendorServicesResponseData,
  IServiceData,
  useFetchServiceDetailsQuery,
} from "@/services";
import { useParams } from "next/navigation";
// ✅ Adjust path if needed

export default function AddServicesFormPage() {
  const { id } = useParams();
  const { data } = useFetchServiceDetailsQuery(id as string);
  const mapToResponseData = (
    data: IServiceData
  ): ICreateVendorServicesResponseData => ({
    id: data.id,
    status: data.status,
    vendorId: data.vendorId.id, // ⚠️ make sure vendorId is of expected type (string or object)
    serviceName: data.serviceName,
    subCategory: data.subCategory,
    imageUrl: data.imageUrl,
    subservices:
      data.subservices?.map((sub) => ({
        name: sub.name || "",
        image: sub.image || "",
        packages:
          sub.packages?.map((pkg) => ({
            name: pkg.name || "",
            description: pkg.description || "",
            rating: pkg.rating ?? 0,
            duration: pkg.duration || "",
            price: Number(pkg.price) || 0,
            priceType: pkg.priceType || "flat",
            image: pkg.image || "",
          })) ?? [],
      })) ?? [],
  });

  const transformedData = data ? mapToResponseData(data) : undefined;

  return <AddServicesForm editForm={true} editData={transformedData} />;
}
