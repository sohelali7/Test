// "use client";
export const dynamic = 'force-dynamic';

import { AdminServicesForm } from "@/features/admin";
/**
 * Page component for adding new services.
 * This component renders the `AddServicesForm` from vendor services-form.
 * 
 */
export default function AddServicesFormPage() {
  return <AdminServicesForm/>;
}