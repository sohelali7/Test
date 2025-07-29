import {
  IDeleteSaveCardResponse,
  TCustomerSaveCardResponseData,
  useDeleteSaveItemMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

interface SaveCardListProps {
  cardData: TCustomerSaveCardResponseData[]; // Made optional to handle undefined case
  refetchSaveCard: () => void;
}

export const SaveCardList = ({
  cardData,
  refetchSaveCard,
}: SaveCardListProps) => {
  // Function to format account number by masking all but last 4 digits
  const formatAccountNumber = (accountNumber: string): string => {
    if (!accountNumber || accountNumber.length !== 16)
      return "Invalid Account Number";
    return `**** **** **** ${accountNumber.slice(-4)}`;
  };

  // Callback function on successful delete
  const handleDeleteSuccessCallback = (data: IDeleteSaveCardResponse) => {
    toast.success(data?.message);
    refetchSaveCard(); // Refresh the saved card list after deletion
  };

  // Callback function on delete error
  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error(error?.message);
  };

  // Mutation hook for deleting a saved card
  const { isPending: DeleteSaveCard, onDeleteSaveCard } =
    useDeleteSaveItemMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  // Function to handle delete button click
  const handleDeleteProduct = (id: string) => {
    if (onDeleteSaveCard) {
      onDeleteSaveCard(id);
    }
  };

  return (
    <div className="space-y-4">
      {/* Handling undefined case with optional chaining */}
      {cardData.map((items: TCustomerSaveCardResponseData) => {
        return (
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
        );
      })}
    </div>
  );
};
