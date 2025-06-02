"use client";

import {  Suspense } from "react";
// import { useAuthStore } from "@/services";
// import { useRouter } from "next/navigation";
import { SignIn } from "@/features/auth";

export default function SignInPage() {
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
        <SignIn />
      </Suspense>
    </main>
  );
}
