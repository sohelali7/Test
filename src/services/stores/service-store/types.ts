/**
 * Represents an individual item in the shopping cart.
 */
export interface IServiceItem {
  id?:string;
  customerZipcode?: string;
  customerId?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerAddress?: string;
  serviceName?: string;
  image?: string;
  orderDate?: string; // ISO format, e.g. "2025-04-20"
  status?: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  totalAmount?: number;
  arrivalTime?: string; // e.g. "09:30"
  serviceTime?: string; // e.g. "3 hours"
  subtotal?: number;
  numberOfBedrooms?: number;
  numberOfBathrooms?: number;
  frequency?: "One-time" | "Weekly" | "Bi-weekly" | "Monthly";
  paymentMethod?: "CASH" | "DEBIT_CARD" | "CREDIT_CARD" | "UPI";
  note?: string;
  subservices?: string[];  // UUID list
  packages?: string[];     // UUID list
  addServiceId?: string;   // single UUID
}

/**
 * Represents the structure of the cart's state that can be persisted.
 * - This is a subset of the full cart state focusing on the items themselves.
 */
export type IPersistServiceStoreTargetState = Partial<{
  items: IServiceItem; // Array of cart items to be stored
}>;

/**
 * Type definition for the set function used to update the cart state.
 */
export type TSetServiceState = (
  partial:
    | IServiceState
    | Partial<IServiceState>
    | ((state: IServiceState) => IServiceState | Partial<IServiceState>),
  replace?: false | undefined
) => void;

/**
 * Represents the overall state of the cart, including methods for state management.
 */
export interface IServiceState {
  items: IServiceItem;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addItem: (newItem: IServiceItem) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateItemQuantity: (key: string, value: any) => void;
  clearService: () => void;
}
