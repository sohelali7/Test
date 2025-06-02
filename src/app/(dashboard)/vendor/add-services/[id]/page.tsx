"use client";

export const dynamic = 'force-dynamic';

import { AddServicesForm } from "@/features/vendor/services-form";
import { useFetchServiceDetailsQuery } from "@/services";
import { useParams } from "next/navigation";

/**
 * Page component for adding new services.
 * This component renders the `AddServicesForm` from vendor services-form.
 *
 * @returns {JSX.Element} The AddServicesForm component.
 */
export default function AddServicesFormPage() {
  const { id } = useParams();
  const { data } = useFetchServiceDetailsQuery(id as string);
  return <AddServicesForm editForm={true} editData={data} />;
}
