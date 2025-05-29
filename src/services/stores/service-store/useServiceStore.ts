import { createZustandStore } from "../../zustand";

import { IServiceItem, IServiceState } from "./types";

import {
  addItemCallback,
  loadPersistedServiceStore,
  updateItemFieldCallback,
  clearServiceCallback,
} from "./callbacks";

const defaultItem: IServiceItem = {
  id: "",
  customerName: "",
  customerEmail: "",
  customerPhone: "",
  customerAddress: "",
  serviceName: "",
  image: "",
  orderDate: "", 
  status: "Pending", 
  totalAmount: 0,
  arrivalTime: "", 
  serviceTime: "",
  subtotal: 0,
  numberOfBedrooms: 0,
  numberOfBathrooms: 0,
  frequency: "One-time", 
  paymentMethod: "CASH", 
  note: "",
  subservices: [], 
  packages: [], 
  addservices: "",
};

/**
 * This tracks changes to the cart items and persists updates to local storage.
 */
export const useServiceStore = createZustandStore<IServiceState>((set) => {
  const localServiceData = loadPersistedServiceStore();

  return {
    items: localServiceData?.items || defaultItem,
    addItem: addItemCallback(set),
    updateItemQuantity: updateItemFieldCallback(set),
    clearService: clearServiceCallback(set),
  };
});
