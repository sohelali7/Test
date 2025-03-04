"use client";

import { useState } from "react";
import { SaveCardList } from "./components/save-cardlist-cards.tsx";
import { Button } from "@/components";
import { cardListData } from "@/constants";

export function SavedCard() {
  const [cardData, setCardData] = useState(cardListData);

  // Function to delete an address
  const deleteAddress = (index: number) => {
    if (confirm("Are you sure you want to delete this address?")) {
      const updatedAddresses = cardData.filter((_, i) => i !== index);
      setCardData(updatedAddresses);
    }
  };

  return (
    <div className="flex flex-col items-center  pb-[15rem] 2xl:pb-[15vw]">
      <div className="w-full bg-white p-4 rounded-lg shadow-lg">
        {/* Address Header with Add Button */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg 2xl:text-[1.5vw] font-semibold text-purple-600">
            Saved Card
          </h2>
          <Button customeclass="" title=" Add Card" variant="teal" />
        </div>

        {/* SaveCard List */}
        <SaveCardList cardData={cardData} onDelete={deleteAddress} />
      </div>
    </div>
  );
}
