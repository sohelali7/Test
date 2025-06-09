// Importing the AdminDashBoard component from the features folder
// "use client";
// export const dynamic = 'force-dynamic';
import { AdminDashBoard } from "@/features/admin";


// DashboardPage Component - This is the main page rendered at /dashboard route (or similar)
export default function DashboardPage() {
  // Rendering the AdminDashBoard component
  return <AdminDashBoard/>;
}
