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
    <div className="pb-[15rem] 2xl:pb-[15vw]">
      {/* Card container with styling */}
      <div className="w-full bg-white p-6 rounded-lg shadow-lg">
        {/* Card header */}
        <div className="flex justify-between items-center mb-4 2xl:py-[1.5vw]">
          <h2 className="text-lg 2xl:text-[1.5vw] font-semibold text-purple-600">
            WishList
          </h2>
        </div>

        {/* Render the WishList component */}
        <WishList />
      </div>
    </div>
  );
}
