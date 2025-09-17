"use client";

export const dynamic = "force-dynamic";
import { useParams } from "next/navigation";
import { ProductDetails } from "@/features";

type TProductDetailsParam = {
  productId: string;
};

export default function ProductDetailsPage() {
  const { productId } = useParams<TProductDetailsParam>();

  if (!productId) {
    return (
      <div className="text-[1rem] 2xl:text-[1.5vw] font-semibold flex justify-center items-center p-[5vw] ">
        Page Data Found
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[3vw]">
      <ProductDetails productId={productId} />
    </div>
  );
}
