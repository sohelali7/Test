"use client";

import { CommercialCleaningService } from "@/features";
import { Suspense } from "react";

export default function CommercialServicePage() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <CommercialCleaningService />
      </Suspense>
    </main>
  );
}
