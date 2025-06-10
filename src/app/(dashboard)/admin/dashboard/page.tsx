// Importing the AdminDashBoard component from the features folder
"use client";

import { AdminDashBoard } from "@/features";

// export const dynamic = 'force-dynamic';


// DashboardPage Component - This is the main page rendered at /dashboard route (or similar)
export default function DashboardPage() {
  // Rendering the AdminDashBoard component
  return <AdminDashBoard/>;
}
