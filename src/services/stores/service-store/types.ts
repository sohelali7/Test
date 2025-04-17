import { TClothingProduct } from "@/services/apis";

/**
 * Represents an individual item in the shopping cart.
 */
export interface IServiceItem {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  discount: number;
  gallery: string[];
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  rating: number;
  popularTags: string[] | null;
  offer: string | null;
  productQuantity?:number
}

/**
 * Represents the structure of the cart's state that can be persisted.
 * - This is a subset of the full cart state focusing on the items themselves.
 */
export type IPersistServiceStoreTargetState = Partial<{
  items: TClothingProduct[]; // Array of cart items to be stored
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
  items: TClothingProduct[]; // Array of items currently in the cart
  addItem: (item: TClothingProduct) => void; // Method to add an item to the cart
  removeItem: (itemId: string) => void; // Method to remove an item by ID
  updateItemQuantity: (itemId: string, quantity: number) => void; // Method to update the quantity of an item
  clearService: () => void; // Method to clear all items in the cart
}
