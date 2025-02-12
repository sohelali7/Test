import { FaTrash } from "react-icons/fa";

interface CardLists {
  id: number;
  bankName: string;
  accountNumber: string;
}

interface SaveCardListProps {
  cardData: CardLists[];
  onDelete: (index: number) => void;
}

// Corrected function syntax
export const SaveCardList: React.FC<SaveCardListProps> = ({
  cardData,
  onDelete,
}) => {
  const formatAccountNumber = (accountNumber: string): string => {
    if (accountNumber.length !== 16) return "Invalid Account Number";

    // Mask all but the last 4 digits
    const maskedPart = "**** **** ****";
    const lastFour = accountNumber.slice(-4);

    return `${maskedPart} ${lastFour}`;
  };
  return (
    <div className="space-y-4">
      {cardData.map((items) => (
        <div
          key={items.id}
          className="bg-lightGray p-4 2xl:p-[1vw] rounded-lg flex justify-between items-center"
        >
          <div>
            <h2 className=" text-[1.1rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] font-bold">
              {items.bankName}
            </h2>
            <p className=" text-[1.2rem] 2xl:text-[1vw] 2xl:leading-[2vw] font-semibold text-textgraycolor">
              {formatAccountNumber(items.accountNumber)}
            </p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => onDelete(items.id)}
              className="text-red-500 hover:text-red-700"
            >
              <FaTrash className=" h-5 w-5 2xl:h-[1.25vw] 2xl:w-[1.25vw]" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
