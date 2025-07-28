"use client"; // Specifies that this is a Client Component in Next.js

import { useState } from "react"; // Import useState for managing state
import { Button } from "@/components"; // Importing Button component
import { useCustomerSaveCardQuery } from "@/services"; // Importing custom hook to fetch saved cards
import { AddCardModal, SaveCardList } from "./components"; // Importing modal and saved card list components

// SavedCard component: Manages saved cards display and addition functionality
export function SavedCard() {
  // State: Controls the visibility of the "Add Card" modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Function: Opens the modal
  const handleOpenModal = () => setIsModalOpen(true);

  // Function: Closes the modal
  const handleCloseModal = () => setIsModalOpen(false);

  // Fetch saved cards using custom query hook
  const { isError, isLoading, data, refetchSaveCard } =
    useCustomerSaveCardQuery();

  // Determine if there is no data
  const hasNoData = !data;

  // Check if fallback UI (loading or error message) should be rendered
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // If data is loading, has an error, or is empty, show a fallback message
  if (shouldRenderFallback) {
    return (
      <p className="text-center py-10 text-[1rem] 2xl:text-[1.2vw]">
        Loading or no data available...
      </p>
    );
  }

  // Function: Refetch saved cards list
  const handleRefetchSaveCard = () => {
    refetchSaveCard();
  };

  return (
    <div className="flex flex-col items-center pb-[15rem] 2xl:pb-[15vw]">
      {/* Card container with shadow and padding */}
      <div className="w-full bg-white p-4 2xl:p-[1vw] rounded-lg 2xl:rounded-[0.5vw] shadow-lg">
        {/* Header section with title and Add Card button */}
        <div className="flex justify-between items-center mb-4 2xl:mb-[1vw]">
          <h2 className="text-[1.2rem] 2xl:text-[1.2vw] font-semibold text-customLightPurple ">
            Saved Card
          </h2>

          {/* Add Card button, opens the modal when clicked */}
          <Button
            customeclass=""
            title=" Add Card"
            variant="teal"
            onClick={handleOpenModal}
          />
        </div>

        {/* Render the list of saved cards */}
        <SaveCardList cardData={data} refetchSaveCard={handleRefetchSaveCard} />
      </div>

      {/* Add Card Modal: Opens when "Add Card" button is clicked */}
      <AddCardModal
        isOpen={isModalOpen} // Controls modal visibility
        onClose={handleCloseModal} // Function to close modal
        refetchSaveCard={handleRefetchSaveCard} // Function to refresh saved cards after adding a new one
      />
    </div>
  );
}
