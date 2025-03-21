
import { CleanServiceModel } from "@/features";
import { Suspense } from "react";

export default function CleaningServicesModelPage() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <CleanServiceModel />
      </Suspense>
    </main>
  );
}
