import { createZustandStore } from "../../zustand"

import { IServiceState } from "./types"

import {
  addItemCallback,
  loadPersistedServiceStore,
  removeItemCallback,
  updateItemQuantityCallback,
  clearServiceCallback,
} from "./callbacks";

/**
 * This tracks changes to the cart items and persists updates to local storage.
 */
export const useServiceStore = createZustandStore<IServiceState>((set) => {
  const localServiceData = loadPersistedServiceStore()

  return {
    items: localServiceData?.items ?? [],
    addItem: addItemCallback(set),
    removeItem: removeItemCallback(set),
    updateItemQuantity: updateItemQuantityCallback(set),
    clearService: clearServiceCallback(set),
  }
})
