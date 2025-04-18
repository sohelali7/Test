
import { BookingDetails } from "@/features/admin";
import { TGetBookingByIdResponseData } from "@/services";

interface IBookingDetailsProps {
  data: TGetBookingByIdResponseData;
  VendorMyBookingByIdRefetch: () => void;
}

/**
 * Page component for order management.
 * This component renders the `BookingDetails` component from vendor features.
 *
 * @returns {JSX.Element} The BookingDetails component.
 */
export default function OrderManagementPage({
  data,
  VendorMyBookingByIdRefetch,
}: IBookingDetailsProps): JSX.Element {
  return (
    <BookingDetails
      data={data}
      VendorMyBookingByIdRefetch={VendorMyBookingByIdRefetch}
    />
  );
}
