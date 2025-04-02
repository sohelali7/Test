import { Button } from "@/components"; // Importing the Button component
import { RxCross2 } from "react-icons/rx"; // Importing the close (cross) icon from react-icons
import { CardForm } from "../card-form"; // Importing the CardForm component

// Define the props interface for the modal component
interface ModalProps {
  isOpen: boolean; // Modal open state
  onClose: () => void; // Function to close the modal
  refetchSaveCard: () => void; // Function to refresh saved cards list
  children?: React.ReactNode; // Optional: Additional modal content
}

// AddCardModal Component: Displays a modal for adding a new card
export function AddCardModal({ isOpen, onClose, refetchSaveCard }: ModalProps) {
  // If modal is not open, return null (don't render anything)
  if (!isOpen) return null;

  // Function: Calls the refetch function to refresh the saved cards list
  const handleRefetchCards = () => {
    refetchSaveCard();
  };

  return (
    // Modal overlay with dark background
    <div className="fixed inset-0 bg-black bg-opacity-55 flex items-center justify-center p-4 z-50">
      
      {/* Modal container with white background, padding, rounded corners, and shadow */}
      <div className="bg-white p-4 lg:p-6 rounded-lg shadow-xl w-[90%] max-w-lg">
        
        {/* Header: Contains Close Button */}
        <div className="flex justify-between items-center mb-4">
          {/* Close button to dismiss the modal */}
          <Button
            customeclass=""
            onClick={onClose} // Closes the modal when clicked
            className="text-gray-500 hover:text-black text-2xl"
            leftIcon={
              <RxCross2
                size={20} // Icon size
                fill="#ffff" // Icon color
                className="2xl:w-10 2xl:h-10 2xl:relative 2xl:bottom-3 2xl:z-10 2xl:right-6"
              />
            }
          />
        </div>

        {/* CardForm Component: Displays the form to add a new card */}
        <CardForm onCancel={onClose} refetchSaveCard={handleRefetchCards} />
      </div>
    </div>
  );
}
