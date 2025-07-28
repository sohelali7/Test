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
    <div className="fixed inset-0 bg-black bg-opacity-55 flex items-center justify-center p-4 2xl:p-[1vw] z-50">
      
      {/* Modal container with white background, padding, rounded corners, and shadow */}
      <div className="bg-white p-4 lg:p-6 2xl:p-[1.5vw] rounded-lg 2xl:rounded-[0.5vw] shadow-xl w-[90%] max-w-lg">


        {/* CardForm Component: Displays the form to add a new card */}
        <CardForm onCancel={onClose} refetchSaveCard={handleRefetchCards} />
      </div>
    </div>
  );
}
