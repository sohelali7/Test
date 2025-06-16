import { TClothingProduct, TNewArrival } from "@/services/apis";

/**
 * Represents an individual item in the shopping cart.
 */
export interface ICartItem {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  price: number;
  productQuantity: number;
  quantity: number;
  discount: number;
  gallery: string[];
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  stockQuantity?: number;
  finalPrice: number;
  rating: number;
  popularTags?: string[] | null;
  offer: string | null;
  vendorId: string;
}

export type TCart = ICartItem | TNewArrival | TClothingProduct;

/**
 * Represents the structure of the cart's state that can be persisted.
 * - This is a subset of the full cart state focusing on the items themselves.
 */
export type IPersistCartStoreTargetState = Partial<{
  items: TCart[]; // Array of cart items to be stored
}>;

/**
 * Type definition for the set function used to update the cart state.
 */
export type TSetCartState = (
  partial:
    | ICartState
    | Partial<ICartState>
    | ((state: ICartState) => ICartState | Partial<ICartState>),
  replace?: false | undefined
) => void;

/**
 * Represents the overall state of the cart, including methods for state management.
 */
export interface ICartState {
  items: TCart[]; // Array of items currently in the cart
  addItem: (item: TCart) => void; // Method to add an item to the cart
  removeItem: (itemId: string) => void; // Method to remove an item by ID
  updateItemQuantity: (itemId: string, quantity: number) => void; // Method to update the quantity of an item
  updateItemTotal: (itemId: string, finalPrice: number) => void; // Method to update the quantity of an item
  clearCart: () => void; // Method to clear all items in the cart
}
