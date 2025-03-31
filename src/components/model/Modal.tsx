interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
  }
  
  export function Modal({ isOpen, onClose, title, children }: ModalProps) {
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
  