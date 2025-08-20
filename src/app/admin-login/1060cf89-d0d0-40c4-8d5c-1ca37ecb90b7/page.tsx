"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const SignIn = dynamic(
  () => import("@/features/auth/login/SignIn").then((mod) => mod.SignIn),
  { ssr: false }
);

export default function AdminLoginClient() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignIn role="admin" />
    </Suspense>
  );
}
