"use client";

import { useState } from "react";
import { AddCardModal, SaveCardList } from "./components";
import { Button } from "@/components";
import { useCustomerSaveCardQuery } from "@/services";


export function SavedCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleSaveCard = (cardData: {
    cardNumber: string;
    nameOnCard: string;
    expiryDate: string;
    cvv: string; 
  }) => {
    console.log("Saved Card Data:", cardData);
    setIsModalOpen(false);
  };
  const { isError, isLoading, data, refetchSaveCard } =
    useCustomerSaveCardQuery();
  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return (
      <p className="text-center py-10 text-[1rem] 2xl:text-[1.2vw]">
        Loading or no data available...
      </p>
    );
  }
  const handleRefetchSaveCard = () => {
    refetchSaveCard();
  };

  
  return (
    <div className="flex flex-col items-center  pb-[15rem] 2xl:pb-[15vw]">
      <div className="w-full bg-white p-4 rounded-lg shadow-lg">
        {/* Address Header with Add Button */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg 2xl:text-[1.5vw] font-semibold text-purple-600">
            Saved Card
          </h2>
          <Button
            customeclass=""
            title=" Add Card"
            variant="teal"
            onClick={handleOpenModal}
          />
        </div>

        {/* SaveCard List */}
        <SaveCardList cardData={data} refetchSaveCard={handleRefetchSaveCard} />
      </div>
      {/* Modal */}
      <AddCardModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveCard}
      />
    </div>
  );
}
