// "use client";
export const dynamic = 'force-dynamic';
import { OrderManagement } from "@/features";

/**
 * Page component for order management.
 * This component renders the `OrderManagement` component from vendor features.
 * 
 * @returns {JSX.Element} The OrderManagement component.
 */
export default function OrderManagementPage() {
  return <OrderManagement />;
}