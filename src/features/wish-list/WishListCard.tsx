"use client"; // This directive enables client-side rendering in Next.js.

import { WishList } from "./components"; // Importing the WishList component.

/**
 * `WishListCard` Component:
 * - Displays a card containing the user's wishlist.
 * - Includes a header and renders the `WishList` component.
 *
 * Props:
 * - No props are passed to this component.
 *
 * @returns {JSX.Element} - A card displaying the user's wishlist.
 */
export function WishListCard() {
  return (
      <div className="flex flex-col gap-6 2xl:gap-[1.5vw] rounded shadow-md p-4 2xl:p-[1vw]">
        <h2 className="text-[1.2rem] 2xl:text-[1.2vw] font-semibold text-customLightPurple ">
        Wishlist
        </h2>

        {/* Render the WishList component */}
        <WishList />
      </div>
  );
}
