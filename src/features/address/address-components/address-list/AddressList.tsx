import { AddressCard } from "../address-card";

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
 * Props for the AddressList component.
 */
interface AddressListProps {
  /** Array of address objects */
  data: Address[];
  /** Function to handle editing an address */
  onEdit: (index: number) => void;
  /** Function to handle deleting an address */
  onDelete: (index: number) => void;
}

/**
 * AddressList component renders a list of addresses with edit and delete actions.
 *
 * @param {Address[]} addresses - List of addresses.
 * @param {(index: number) => void} onEdit - Callback function for editing an address.
 * @param {(index: number) => void} onDelete - Callback function for deleting an address.
 *
 * @returns {JSX.Element} The rendered AddressList component.
 */
export function AddressList({
  data,
  onEdit, 
  onDelete,
}: AddressListProps): JSX.Element {
  return (
    <div className="space-y-4">
      {data.map((items) => (
        <AddressCard
          key={items.id} // Using a unique ID instead of index for better React performance
          address={items}
          onEdit={() => onEdit(items.id)}
          onDelete={() => onDelete(items.id)}
        />
      ))}
    </div>
  );
}
