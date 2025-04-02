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
}

/**
 * Modal Component
 * 
 * A reusable modal component that displays content in a centered overlay.
 *
 * @component
 * @param {ModalProps} props - Component props.
 * @param {boolean} props.isOpen - Controls the visibility of the modal.
 * @param {() => void} props.onClose - Function to close the modal.
 * @param {string} props.title - Title displayed in the modal header.
 * @param {React.ReactNode} props.children - Content inside the modal.
 * @returns {JSX.Element | null} A modal if `isOpen` is true, otherwise null.
 */
export function Modal({ isOpen, onClose, title, children }: ModalProps): JSX.Element | null {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-55 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-4 lg:p-6 rounded-lg shadow-xl w-[90%] max-w-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black text-2xl">
            ✖
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}