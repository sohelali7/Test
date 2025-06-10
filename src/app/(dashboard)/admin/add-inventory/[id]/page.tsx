"use client";

import dynamic from "next/dynamic";
import { useVendorInventorydetailsbyIdQuery } from "@/services";
import { useParams } from "next/navigation";

// 👇 If Inventorys is named export
const Inventorys = dynamic(
  () => import("@/features/inventorys").then((mod) => mod.Inventorys),
  { ssr: false }
);

// 👇 If Inventorys is default export, then simply do:
// const Inventorys = dynamic(() => import("@/features/inventorys"), { ssr: false });

export default function FormInventoryPage() {
  const { id } = useParams();
  const inventoryId = id as string;

  const { isError, isLoading, data } =
    useVendorInventorydetailsbyIdQuery(inventoryId);

  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading Product...</div>;
  }

  return <Inventorys editData={data} />;
}
