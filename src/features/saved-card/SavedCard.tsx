"use client";

import { useState } from "react";
import { Button } from "@/components";
import { useCustomerSaveCardQuery } from "@/services";
import { AddCardModal, SaveCardList } from "./components";

export function SavedCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const { isError, isLoading, data, refetchSaveCard } =
    useCustomerSaveCardQuery();

  const handleRefetchSaveCard = () => {
    refetchSaveCard();
  };

  // ✅ Conditional messages
  if (isLoading) {
    return (
      <p className="text-center py-10 text-[1rem] 2xl:text-[1.2vw]">
        Loading...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-center py-10 text-red-500 text-[1rem] 2xl:text-[1.2vw]">
        Failed to load saved cards.
      </p>
    );
  }

  if (!data || data.length === 0) {
    return (
      <p className="text-center py-10 text-[1rem] 2xl:text-[1.2vw]">
        No saved cards found.
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center pb-[15rem] 2xl:pb-[15vw]">
      <div className="w-full bg-white p-4 2xl:p-[1vw] rounded-lg 2xl:rounded-[0.5vw] shadow-lg">
        <div className="flex justify-between items-center mb-4 2xl:mb-[1vw]">
          <h2 className="text-[1.2rem] 2xl:text-[1.2vw] font-semibold text-customLightPurple">
            Saved Card
          </h2>

          <Button
            customeclass=""
            title=" Add Card"
            variant="teal"
            onClick={handleOpenModal}
          />
        </div>

        <SaveCardList cardData={data} refetchSaveCard={handleRefetchSaveCard} />
      </div>

      <AddCardModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        refetchSaveCard={handleRefetchSaveCard}
      />
    </div>
  );
}
