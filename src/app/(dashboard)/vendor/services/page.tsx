// "use client";
export const dynamic = 'force-dynamic';
import { VendorServices } from "@/features";

/**
 * Page component for managing vendor services.
 * This component renders the `Services` component from vendor features.
 * 
 * @returns {JSX.Element} The Services component.
 */
export default function ServicesPage() {
  return <VendorServices />;
}
