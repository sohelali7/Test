// "use client";
export const dynamic = 'force-dynamic';
import { MyBooking } from "@/features";

/**
 * Page component for displaying user bookings.
 * This component renders the `MyBooking` component from vendor features.
 * 
 * @returns {JSX.Element} The MyBooking component.
 */
export default function MyBookingPage() {
  return <MyBooking />;
}