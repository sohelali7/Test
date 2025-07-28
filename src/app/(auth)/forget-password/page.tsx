"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

const ForgetPassword = dynamic(
  () => import("@/features/auth").then((mod) => mod.ForgetPassword),
  { ssr: false }
);

export default function ForgetPasswordPage() {
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };

  return <ForgetPassword goBack={handleGoBack} userRole="customer" />;
}
