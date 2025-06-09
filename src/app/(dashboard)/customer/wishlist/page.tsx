/**
 * `WishListPage` Component:
 * - This is the main page for displaying the user's wishlist.
 * - It imports and renders the `WishListCard` component.
 *
 * Props:
 * - No props are passed to this component.
 *
 * @returns {JSX.Element} - A page displaying the `WishListCard` component.
 */
// "use client";
export const dynamic = 'force-dynamic';
import { WishListCard } from "@/features"; // Importing the WishListCard component from the features directory.

export default function WishListPage() {
  return <WishListCard />;
}
