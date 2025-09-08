import { FaEdit, FaTrash } from "react-icons/fa";

/**
 * Type definition for an address object.
 */
interface Address {
  id: string;
  firstName: string;
  lastName: string;
  companyName: string | undefined;
  streetAddress: string;
  country: string;
  state: string;
  email: string;
  phone: string;
  addressType: "Home" | "Office";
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
 */
export const AddressCard: React.FC<AddressProps> = ({
  address,
  onEdit,
  onDelete,
}) => {
  
  return (
    <div className="bg-gray-100 p-4 2xl:px-[1vw] rounded-lg flex justify-between items-center">
      <div>
        <h2 className="text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
          FullName :{" "} 
             <span className="font-medium">
            {address.firstName} {address.lastName}
          </span>
        </h2>
        <p className="text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
          Company Name :{" "}
          <span className="font-medium">{address.companyName}</span>
        </p>
        <p className="text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
          Street Address :{" "}
          <span className="font-medium">{address.streetAddress}</span>
        </p>
        <p className="text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
          Country/State :{" "}
          <span className="font-medium">
            {" "}
            {address.country}, {address.state}
          </span>
        </p>
        <p className="text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
          Email : <span className="font-medium"> {address.email}</span>
        </p>

        <p className="text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
          Phone Number : <span className="font-medium"> {address.phone}</span>
        </p>
      </div>
      <div className="flex space-x-3">
        <button
          onClick={onEdit}
          className="text-green-500 hover:text-green-700"
        >
          <FaEdit className="h-5 w-5 2xl:h-[1.5vw] 2xl:w-[1.5vw]" />
        </button>
        <button onClick={onDelete} className="text-red-500 hover:text-red-700">
          <FaTrash className="h-5 w-5 2xl:h-[1.5vw] 2xl:w-[1.5vw]" />
        </button>
      </div>
    </div>
  );
};
