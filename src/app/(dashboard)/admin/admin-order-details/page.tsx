
import { AdminOrderDetails } from "@/features/admin";
import { TVendorgetOrderHistroyDetailResponseData } from "@/services";

type OrderDetailsProps = {
  /**
   * Order details data fetched from API.
   * This data includes customer, product, and payment details.
   */
  data: TVendorgetOrderHistroyDetailResponseData;
};

export default function AdminOrderDetailsPage({data}:OrderDetailsProps){
    return <AdminOrderDetails data={data} />
}      