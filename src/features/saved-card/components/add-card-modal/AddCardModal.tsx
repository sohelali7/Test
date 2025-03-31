import { Button } from "@/components";
import { RxCross2 } from "react-icons/rx";
import { CardForm } from "../card-form";

interface ModalProps {
  isOpen: boolean; // Modal open state
  onClose: () => void; // Function to close the modal
  refetchSaveCard: () => void; // Function to close the modal
  children?: React.ReactNode; // Modal content (optional)
}

export function AddCardModal({ isOpen, onClose, refetchSaveCard }: ModalProps) {
  if (!isOpen) return null;

  const handleRefetchCards = () => {
    console.log("mkmkmkmkmkm:::")
    refetchSaveCard();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-55 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-4 lg:p-6 rounded-lg shadow-xl w-[90%] max-w-lg">
        {/* Header with Title & Close Button */}
        <div className="flex justify-between items-center mb-4">
          <Button
            customeclass=""
            onClick={onClose}
            className="text-gray-500 hover:text-black text-2xl"
            leftIcon={
              <RxCross2
                size={20}
                fill="#ffff"
                className="2xl:w-10 2xl:h-10 2xl:relative 2xl:bottom-3 2xl:z-10 2xl:right-6"
              />
            }
          />
        </div>

        {/* Card Form Component */}
        <CardForm onCancel={onClose} refetchSaveCard={handleRefetchCards} />
      </div>
    </div>
  );
}
