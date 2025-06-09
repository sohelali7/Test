// "use client";
export const dynamic = 'force-dynamic';
import { AddServicesForm } from "@/features/vendor/services-form";

/**
 * Page component for adding new services.
 * This component renders the `AddServicesForm` from vendor services-form.
 * 
 * @returns {JSX.Element} The AddServicesForm component.
 */
export default function AddServicesFormPage() {
  return <AddServicesForm editForm={false} />;
}