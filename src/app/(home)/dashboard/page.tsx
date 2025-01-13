'use client'
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "@/services";


export default function Dashboard() {
  const { activeSession } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!activeSession) {
      router.push("/sign-in");
    }
  }, [activeSession, router]);

  return <></>;
}