"use client";

import { PropertyMaintenance } from "@/features";
import { Suspense } from "react";

export default function PropertyMaintenancesPage() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <PropertyMaintenance/>
      </Suspense>
    </main>
  );
}