

import { AdminOrderDetails } from "@/features/admin";
import { TVendorgetOrderHistroyDetailResponseData } from "@/services";

type OrderDetailsProps = {
  /**
   * Order details data fetched from API.
   * This data includes customer, product, and payment details.
   */
  data: TVendorgetOrderHistroyDetailResponseData;
};
/**
 * Page component for adding a new product.
 * This component renders the `OrderDetails` from vendor features.
 *
 * @
 * **/
export default function OrderDetailsPage({ data }: OrderDetailsProps) {
  return <AdminOrderDetails data={data} />;
}
