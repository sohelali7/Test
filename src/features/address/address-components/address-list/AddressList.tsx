import { AddressCard } from "../address-card";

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
 * Props for the AddressList component.
 */
interface AddressListProps {
  /** Array of address objects */
  data: Address[];
  /** Function to handle editing an address */
  onEdit: (data: Address | null) => void;
  /** Function to handle deleting an address */
  onDelete: (id: string) => void;
}

/**
 * AddressList component renders a list of addresses with edit and delete actions.
 *
 */
export function AddressList({
  data,
  onEdit, 
  onDelete,
}: AddressListProps): JSX.Element {
  console.log("o---------->>>>",data)
  return (
    <div className="space-y-4">
      {data.map((items) => (
        <AddressCard
          key={items.id} // Using a unique ID instead of index for better React performance
          address={items}
          onEdit={() => onEdit(items)}
          onDelete={() => onDelete(items.id)}
        />
      ))}
    </div>
  );
}
