"use client"; // Enables client-side rendering in Next.js

import React from "react"; // Importing React for component creation
import { ModalOverlay } from "../modal-overlay"; // Importing the ModalOverlay component

// Defining the props interface for the Modal component
interface IModalProps {
  isModalOpen: boolean; // Boolean to control modal visibility
  closeModal: () => void; // Function to close the modal
  type: "success" | "error"; // Type of modal (success or error)
  message: string; // Message to be displayed in the modal
}

/**
 * A modal component that handles success and error states.
 *
 * @param {IModalProps} props - The props for the Modal component.
 * @returns JSX.Element
 */
export const Modal: React.FC<IModalProps> = ({
  isModalOpen, // Controls whether the modal is open or not
  closeModal, // Function to close the modal
  type, // Type of modal ("success" or "error")
  message, // Message displayed inside the modal
}) => {
  const isSuccess = type === "success"; // Boolean flag to check if the modal type is success

  return (
    // ModalOverlay component wraps the modal content
    <ModalOverlay isOpen={isModalOpen} onClose={closeModal}>
        <div className="text-center"> {/* Centered content inside modal */}
          <h2 className="text-lg font-bold mb-2">
            {isSuccess ? "Success!" : "Error!"} {/* Display appropriate title based on modal type */}
          </h2>
          <p className="text-gray-700 mb-4">{message}</p> {/* Display modal message */}
          <button
            onClick={closeModal} // Close modal on button click
            className={`px-4 py-2 rounded text-white ${
              isSuccess ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
            } transition duration-200`} // Apply conditional styling based on modal type
          >
            Close
          </button>
        </div>
    </ModalOverlay>
  );
};
