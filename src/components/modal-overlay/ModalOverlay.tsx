import React, { ReactNode } from "react";

type ModalOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  height?: string;
  /** Optional custom width class (e.g., w-[600px], w-[80%]) */
  width?: string;
};

export const ModalOverlay: React.FC<ModalOverlayProps> = ({
  isOpen,
  onClose,
  children,
  height = "h-auto",
  width = "w-[90%] max-w-lg",
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center pt-[2rem] md:items-center justify-center z-50 px-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div
        className={`relative bg-white rounded-2xl shadow-lg p-6 ${width} ${height}`}
      >
        <button
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-800"
          onClick={onClose}
        >
          ✖
        </button>
        {children}
      </div>
    </div>
  );
};
