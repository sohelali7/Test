import { CardForm } from "../card-form";

interface AddCardModalProps {
  isOpen: boolean; // Controls whether the modal is visible
  onClose: () => void; // Function to close the modal
  onSave: (cardData: {
    cardNumber: string;
    nameOnCard: string;
    expiryDate: string;
    cvv: string;
  }) => void; // Function to handle card saving
}

export function AddCardModal({ isOpen, onClose, onSave }: AddCardModalProps) {
  // If modal is not open, do not render anything
  if (!isOpen) return null;

  return (
    // Overlay background with blur effect to highlight modal
    <div className="fixed inset-0 bg-black bg-opacity-55 flex items-center justify-center p-4 absolute z-50">
      {/* Modal container */}
      <div className="bg-white p-3 lg:p-6 2xl:p-[2vw] rounded-lg shadow-lg w-[18rem] lg:w-[32rem] xl:w-[45rem] 2xl:w-[45vw]">
        {/* Modal Title */}
        <h2 className="text-[1rem] 2xl:text-[1.2vw] font-semibold mb-4">
          Add Card
        </h2>

        {/* Card Form Component to handle input fields */}
        <CardForm onSave={onSave} onCancel={onClose} />
      </div>
    </div>
  );
}
