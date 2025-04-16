"use client"

import { CleanServices } from "@/features";
import { useFetchServiceDetailsQuery } from "@/services";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

export default function CleaningServicesPage() {
  const paramId = useSearchParams().get("id") as string
  const {data} = useFetchServiceDetailsQuery(paramId)
  console.log(data,"data:::::")
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <CleanServices />
      </Suspense>
    </main>
  );
}
