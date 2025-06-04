"use client";


export const dynamic = 'force-dynamic';
import { BookingDetails } from "@/features";
import { useVendorMyBookingByIdQuery } from "@/services";
import { useParams } from "next/navigation";

/**
 * Page component for displaying booking details.
 */
export default function BookingDetailsPage() {
  const { bookingId } = useParams();
  // Directly assign since it's already a string
  const id = bookingId as string;
  const { isError, isLoading, data, VendorMyBookingByIdRefetch } =
    useVendorMyBookingByIdQuery(id);

  const shouldRenderFallback = isLoading || isError || !data;

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }
  console.log("useVendorMyBookingByIdQuery::", data);
  return (
    <BookingDetails
      data={data}
      VendorMyBookingByIdRefetch={VendorMyBookingByIdRefetch}
    />
  );
}
