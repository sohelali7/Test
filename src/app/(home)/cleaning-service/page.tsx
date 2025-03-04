import { CleanServices } from "@/features";
import { Suspense } from "react";

export default function CleaningServicesPage() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <CleanServices />
      </Suspense>
    </main>
  );
}
