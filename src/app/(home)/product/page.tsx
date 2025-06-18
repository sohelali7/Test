"use client";

import { Product } from "@/features";
import { Suspense } from "react";

export default function ProductPage() {
  return (
    <div>
      <Suspense fallback={<div>Loading filters...</div>}>
        <Product />;
      </Suspense>
    </div>
  );
}
