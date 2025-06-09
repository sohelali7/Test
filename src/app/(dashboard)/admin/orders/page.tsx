// "use client";
export const dynamic = 'force-dynamic';
import { AdminOrderManagement } from "@/features/admin";
/**
 * Page component for order management.
 * This component renders the `OrderManagement` component from vendor features.
 * 
 * @returns {JSX.Element} The OrderManagement component.
 */
export default function OrderManagementPage() {
  return <AdminOrderManagement />;
}