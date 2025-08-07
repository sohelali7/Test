import React from "react";

/**
 * Props for the Modal component.
 */
interface ModalProps {
  /** Determines if the modal is open. */
  isOpen: boolean;
  /** Function to close the modal. */
  onClose: () => void;
  /** Title displayed in the modal header. */
  title: string;
  /** Content to be displayed inside the modal. */
  children: React.ReactNode;
  /** Optional custom height class (e.g., h-[500px], h-[80vh]) */
  height?: string;
  /** Optional custom width class (e.g., w-[600px], w-[80%]) */
  width?: string;
}

/**
 * Modal Component
 *
 * A reusable modal component that displays content in a centered overlay.
 */
export function ModalCard({
  isOpen,
  onClose,
  title,
  children,
  height = "h-auto",
  width = "w-[90%] max-w-lg",
}: ModalProps): JSX.Element | null {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-55 flex items-center justify-center p-4 z-50">
      <div
        className={`bg-white p-4 lg:p-6 rounded-lg shadow-xl ${width} ${height}`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg 2xl:text-[1.3vw] font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-2xl 2xl:text-[1.8vw]"
          >
            ✖
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
