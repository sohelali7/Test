import { FaEdit, FaTrash } from "react-icons/fa";

/**
 * Type definition for an address object.
 */
interface Address {
  id: number;
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  country: string;
}

/**
 * Props for the AddressCard component.
 */
interface AddressProps {
  address: Address;
  onEdit: () => void;
  onDelete: () => void;
}

/**
 * AddressCard component displays an address with edit and delete options.
 *
 * @param {Address} address - The address details to be displayed.
 * @param {() => void} onEdit - Function triggered when the edit button is clicked.
 * @param {() => void} onDelete - Function triggered when the delete button is clicked.
 * @returns JSX.Element representing the address card.
 */
export const AddressCard: React.FC<AddressProps> = ({
  address,
  // onEdit,
  // onDelete,
}) => {
  return (
    <div className="bg-gray-100 p-4 2xl:px-[1vw] rounded-lg flex justify-between items-center">
      <div>
        <h2 className="text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw] font-bold">
          {address.name}
        </h2>
        <p className="text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw] font-semibold text-textgraycolor ">
          {address.street}, {address.city}, {address.state} {address.zip}
        </p>
        <p className="text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw] font-semibold">
          {address.phone}
        </p>
      </div>
      <div className="flex space-x-3">
        <button
          // onClick={onEdit}
          className="text-green-500 hover:text-green-700"
        >
          <FaEdit className="h-5 w-5 2xl:h-[1.5vw] 2xl:w-[1.5vw]" />
        </button>
        <button
          // onClick={onDelete}
          className="text-red-500 hover:text-red-700"
        >
          <FaTrash className="h-5 w-5 2xl:h-[1.5vw] 2xl:w-[1.5vw]" />
        </button>
      </div>
    </div>
  );
};
