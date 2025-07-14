"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
// import { useAuthStore } from "@/services";
// import { useRouter } from "next/navigation";

const SignIn = dynamic(
  () => import("@/features/auth/login/SignIn").then((mod) => mod.SignIn),
  { ssr: false }
);

export default function userSignInPage() {
  // const router = useRouter();

  // const { activeSession } = useAuthStore();
  // const userRole = activeSession?.user?.role;

  // useEffect(() => {
  //   if (userRole === "user") {
  //     router.push("/customer/account");
  //   } else if (userRole === "vendor") {
  //     router.push("/vendor/dashboard");
  //   } else if (userRole === "admin") {
  //     router.push("/admin/dashboard");
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [userRole]);
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <SignIn role="customer" />
      </Suspense>
    </main>
  );
}
