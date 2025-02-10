"use client";

import { InputField } from "@/components";
import { useState } from "react";
import { RiEdit2Fill } from "react-icons/ri";

/**
 * Interface representing an address entry.
 */
interface Address {
  id: number;
  name: string;
  address: string;
  phone: string;
}

/**
 * Initial list of addresses.
 */
const initialAddresses: Address[] = [
  {
    id: 1,
    name: "Dianne Russell",
    address: "4140 Parker Rd. Allentown, New Mexico 31134",
    phone: "+1 (555) 123-4567",
  },
];

/**
 * SavedAddress component renders the list of saved addresses,
 * allows for in-place editing, and saving of updated address details.
 */
export function SavedAddress() {
  // State to store the list of addresses.
  const [addresses, setAddresses] = useState(initialAddresses);
  // State to track which address is currently being edited (by id).
  const [editAddress, setEditAddress] = useState<number | null>(null);
  // State to hold the current edited data for the address.
  const [editedData, setEditedData] = useState<Address | null>(null);

  /**
   * Initiates the edit mode for a selected address.
   * @param address - The address object to be edited.
   */
  const handleAddressEdit = (address: Address) => {
    setEditAddress(address.id);
    setEditedData({ ...address });
  };

  /**
   * Handles changes to the input fields in edit mode.
   * @param e - The change event from the input element.
   * @param field - The field of the address object being updated.
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof Address
  ) => {
    if (editedData) {
      setEditedData({ ...editedData, [field]: e.target.value });
    }
  };

  /**
   * Saves the updated address details and exits edit mode.
   */
  const handleSave = () => {
    setAddresses(
      addresses.map((addr) => (addr.id === editedData?.id ? editedData : addr))
    );
    setEditAddress(null);
    setEditedData(null);
  };

  return (
    <div>
      <h2 className="text-[1rem] 2xl:text-[1.3vw] font-semibold mb-3">
        Saved Address
      </h2>
      {addresses.map((address) => (
        <div
          key={address.id}
          className="flex justify-between items-center border rounded-lg border-purple-400 bg-white mb-2 p-5 "
        >
          <div>
            {editAddress === address.id ? (
              // Render input fields for editing address details.
              <>
                <input
                  type="text"
                  value={editedData?.name}
                  onChange={(e) => handleChange(e, "name")}
                  className="border p-1 rounded w-full mb-1"
                />
                <input
                  type="text"
                  value={editedData?.address}
                  onChange={(e) => handleChange(e, "address")}
                  className="border p-1 rounded w-full mb-1"
                />
                <input
                  type="text"
                  value={editedData?.phone}
                  onChange={(e) => handleChange(e, "phone")}
                  className="border p-1 rounded w-full"
                />
              </>
            ) : (
              // Render the address details when not in edit mode.
              <div className="flex items-start space-x-3">
                {/* Checkbox for selecting the address (functionality can be extended) */}
                <InputField
                  name=""
                  type="checkbox"
                  className="mt-1 mr-2 w-5 h-5 2xl:w-[1.3vw] 2xl:h-[1.3vw] accent-purple-500"
                />

                {/* Display address details */}
                <div className="flex flex-col">
                  <p className="font-semibold text-[1rem] 2xl:text-[1.3vw] ">
                    {address.name}
                  </p>
                  <p className="text-[1rem] 2xl:text-[1vw] ">
                    {address.address}
                  </p>
                  <p className="text-[1rem] 2xl:text-[1vw] ">{address.phone}</p>
                </div>
              </div>
            )}
          </div>
          <div className="text-green-600 hover:text-green-800 flex items-center gap-2">
            {editAddress === address.id ? (
              // Render save button when in edit mode.
              <button
                onClick={handleSave}
                className="text-blue-600 hover:text-blue-800"
              >
                Save
              </button>
            ) : (
              // Render edit icon for switching to edit mode.
              <RiEdit2Fill
                size={18}
                onClick={() => handleAddressEdit(address)}
                className="2xl:w-[5vw] 2xl:h-[1.3vw]"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
