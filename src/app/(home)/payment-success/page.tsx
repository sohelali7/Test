import { Suspense } from "react";
import { PaymentSuccess } from "@/features/payment/payment-success";

export default function PaymentSuccessPage() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <PaymentSuccess />
      </Suspense>
    </main>
  );
}
