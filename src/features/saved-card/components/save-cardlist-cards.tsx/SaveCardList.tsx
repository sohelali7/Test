import {
  IDeleteSaveCardResponse,
  TCustomerSaveCardResponseData,
  useDeleteSaveItemMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

interface SaveCardListProps {
  cardData: TCustomerSaveCardResponseData[];
  refetchSaveCard: () => void;
}

export const SaveCardList = ({
  cardData,
  refetchSaveCard,
}: SaveCardListProps) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Format account number
  const formatAccountNumber = (accountNumber: string): string => {
    if (!accountNumber || accountNumber.length !== 16)
      return "Invalid Account Number";
    return `**** **** **** ${accountNumber.slice(-4)}`;
  };

  // Delete success callback
  const handleDeleteSuccessCallback = (data: IDeleteSaveCardResponse) => {
    toast.success(data?.message);
    refetchSaveCard();
  };

  // Delete error callback
  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error?.message);
  };

  // Delete mutation hook
  const { isPending: DeleteSaveCard, onDeleteSaveCard } =
    useDeleteSaveItemMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  // On delete icon click → show modal
  const handleDeleteProduct = (id: string) => {
    setDeleteId(id);
  };

  // Confirm delete
  const confirmDelete = () => {
    if (deleteId) {
      onDeleteSaveCard(deleteId);
      setDeleteId(null);
    }
  };

  // Cancel delete
  const cancelDelete = () => {
    setDeleteId(null);
  };

  return (
    <div className="space-y-4">
      {cardData.map((items: TCustomerSaveCardResponseData) => (
        <div
          key={items.id}
          className="bg-cloudMist p-4 2xl:p-[1vw] rounded-lg 2xl:rounded-[0.5vw] flex justify-between items-center"
        >
          <div>
            <h2 className="text-[1.1rem] 2xl:text-[1.1vw] 2xl:leading-[2vw] font-bold">
              {items.cardType}
            </h2>
            <p className="text-[0.9rem] 2xl:text-[0.9vw] 2xl:leading-[2vw] font-semibold text-textgraycolor">
              {formatAccountNumber(items.cardNumber)}
            </p>
          </div>

          <div className="flex space-x-3">
            <button
              disabled={DeleteSaveCard}
              onClick={() => handleDeleteProduct(items.id)}
              className="text-red-500 hover:text-red-700"
            >
              <FaTrash className="h-5 w-5 2xl:h-[1.25vw] 2xl:w-[1.25vw]" />
            </button>
          </div>
        </div>
      ))}

      {/* ✅ Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[9999]">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[90%] max-w-md text-center">
            <h2 className="text-[1rem] font-semibold mb-4">
              Are you sure you want to delete this card?
            </h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={confirmDelete}
                disabled={DeleteSaveCard}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
              >
                Confirm
              </button>
              <button
                onClick={cancelDelete}
                className="px-4 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
