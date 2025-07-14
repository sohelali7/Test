
import { Suspense } from "react";
import { Payment } from "@/features";

export default function ThankyouPage() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <Payment />
      </Suspense>
    </main>
  );
}
