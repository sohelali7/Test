import { localStorageUtil } from "@/utils";

import {
  IPersistServiceStoreTargetState,
  IServiceItem,
  // IServiceState,
  TSetServiceState,
} from "./types";

/**
 * This tracks persisted cart state in local storage.
 * Covers (cartItems)
 */
export const STORAGE_KEY_CART_STATE = "cart-state";

/**
 * This retrieves and decrypts the cart information from secure local storage.
 */
export const loadPersistedServiceStore =
  (): IPersistServiceStoreTargetState | null => {
    // Call get method to retrieve the stored data
    const storedData = localStorageUtil.get<IPersistServiceStoreTargetState>(
      STORAGE_KEY_CART_STATE
    );

    // If the stored data is not null and is an object, return it
    if (storedData && typeof storedData === "object") {
      return storedData as IPersistServiceStoreTargetState; // Cast to the expected type
    }

    return null; // Return null if storedData is null or not an object
  };

/**
 * This persists the cart information to secure local storage.
 */
export const persistServiceStore = (
  targetState: IPersistServiceStoreTargetState
) => {
  const prevState = loadPersistedServiceStore();

  // Ensure prevState is an object or default to an empty object
  const newState = {
    ...(prevState ?? {}), // If prevState is null, default to an empty object
    ...targetState,
  };

  localStorageUtil.set(STORAGE_KEY_CART_STATE, newState);
};

/**
 * Adds a new item to the cart and persists it.
 */
export function addItemCallback(set: TSetServiceState) {
  return function addItem(newItem: IServiceItem) {
    set((state) => {
      const updatedItem = {
        ...state.items,
        ...newItem,
      };

      persistServiceStore({ items: updatedItem });
      return { items: updatedItem };
    });
  };
}

/**
 * Updates the quantity of an item in the cart and persists it.
 */
export function updateItemFieldCallback(set: TSetServiceState) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return function updateItemField(key: string, value: any) {
    set((state) => {
      const updatedItem = {
        ...state.items,
        [key]: value,
      };

      const newState = { items: updatedItem };

      persistServiceStore(newState); // store with correct key
      return newState;
    });
  };
}

/**
 * Clears all items from the cart and persists it.
 */
export function clearServiceCallback(set: TSetServiceState) {
  return function clearService() {
    const emptyState = { items: undefined };

    set(() => emptyState);
    persistServiceStore(emptyState);
  };
}
