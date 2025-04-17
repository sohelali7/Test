import { localStorageUtil } from "@/utils"

import {
  IPersistServiceStoreTargetState,
  TSetServiceState,
} from "./types"
import {TClothingProduct } from "@/services/apis/clients"

/**
 * This tracks persisted cart state in local storage.
 * Covers (cartItems)
 */
export const STORAGE_KEY_CART_STATE = "cart-state"

/**
 * This retrieves and decrypts the cart information from secure local storage.
 */
export const loadPersistedServiceStore =
  (): IPersistServiceStoreTargetState | null => {
    // Call get method to retrieve the stored data
    const storedData = localStorageUtil.get<IPersistServiceStoreTargetState>(
      STORAGE_KEY_CART_STATE
    )

    // If the stored data is not null and is an object, return it
    if (storedData && typeof storedData === "object") {
      return storedData as IPersistServiceStoreTargetState // Cast to the expected type
    }

    return null // Return null if storedData is null or not an object
  }

/**
 * This persists the cart information to secure local storage.
 */
export const persistServiceStore = (targetState: IPersistServiceStoreTargetState) => {
  const prevState = loadPersistedServiceStore()

  // Ensure prevState is an object or default to an empty object
  const newState = {
    ...(prevState ?? {}), // If prevState is null, default to an empty object
    ...targetState,
  }

  localStorageUtil.set(STORAGE_KEY_CART_STATE, newState)
}

/**
 * Adds a new item to the cart and persists it.
 */
export function addItemCallback(set: TSetServiceState) {
  return function addItem(newItem: TClothingProduct) {
    set((state) => {
      const updatedState = {
        items: [...state.items, newItem],
      }

      persistServiceStore(updatedState)

      return updatedState
    })
  }
}

/**
 * This removes an item from the cart and persists it.
 */
export function removeItemCallback(set: TSetServiceState) {
  return function removeItem(itemId: string) {
    set((state) => {
      const updatedState = {
        items: state.items.filter((item) => item?.id !== itemId),
      }

      persistServiceStore(updatedState)

      return updatedState
    })
  }
}

/**
 * Updates the quantity of an item in the cart and persists it.
 */
export function updateItemQuantityCallback(set: TSetServiceState) {
  return function updateItemQuantity(itemId: string, quantity: number) {
    set((state) => {
      const updatedState = {
        items: state?.items?.map((item) =>
          item.id === itemId
            ? { ...item, productQuantity: quantity } // Ensure productQuantity is updated
            : item
        ),
      };
  
      persistServiceStore(updatedState);
  
      return updatedState;
    });
  };
}

/**
 * Clears all items from the cart and persists it.
 */
export function clearServiceCallback(set: TSetServiceState) {
  return function clearService() {
    const updatedState = {
      items: [],
    };

    set(() => updatedState);

    persistServiceStore(updatedState);
  };
}
