"use client";

import { InputField } from "@/components";
import { useAuthStore } from "@/services";
import { useState } from "react";
import { RiEdit2Fill } from "react-icons/ri";

/**
 * Interface representing an address entry.
 */
interface Address {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}

interface Props {
  setAddress: (address: Address) => void; // Optional prop for parent communication
}

/**
 * SavedAddress component renders the list of saved addresses,
 * allows for in-place editing, and saving of updated address details.
 */
export function SavedAddress({ setAddress }: Props) {
  const { activeSession } = useAuthStore();
  const user = activeSession?.user;

  // Convert user to Address if available
  const userAddress: Address | null = user
    ? {
        id: user.id,
        name: user.name || "",
        address: user.address || "",
        phone: user.phoneNumber || "",
        email: user.email || "",
      }
    : null;

  // State to store the list of addresses.
  const [addresses, setAddresses] = useState<Address[]>(
    userAddress ? [userAddress] : []
  );

  // State to track which address is currently being edited (by id).
  const [editAddress, setEditAddress] = useState<string | null>(null);

  // State to hold the current edited data for the address.
  const [editedData, setEditedData] = useState<Address | null>(null);

  // State to track selected address id
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null
  );

  // Start editing a specific address
  const handleAddressEdit = (address: Address) => {
    setEditAddress(address.id);
    setEditedData({ ...address });
  };

  // Handle field value changes during editing
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof Address
  ) => {
    if (editedData) {
      setEditedData({ ...editedData, [field]: e.target.value });
    }
  };

  // Save edited address data
  const handleSave = () => {
    if (editedData) {
      setAddresses((prev) =>
        prev.map((addr) => (addr.id === editedData.id ? editedData : addr))
      );
      if (selectedAddressId === editedData.id && setAddress) {
        setAddress(editedData); // Send updated address
      }
    }
    setEditAddress(null);
    setEditedData(null);
  };

  // ✅ Handle checkbox select
  const handleCheckboxSelect = (id: string) => {
    setSelectedAddressId(id);
    const selected = addresses.find((a) => a.id === id);
    if (selected && setAddress) {
      setAddress(selected); // ✅ Send selected address to parent
    }
  };

  return (
    <div>
      <h2 className="text-[1rem] 2xl:text-[1.3vw] font-semibold mb-3 2xl:mb-[0.75vw]">
        Saved Address
      </h2>
      {addresses.map((address) => (
        <div
          key={address.id}
          className="flex justify-between items-center border rounded-lg 2xl;rounded-[0.5vw] border-purple-400 bg-white mb-2 2xl:mb-[0.5vw] p-5 2xl:p-[1.25vw] "
        >
          <div>
            {editAddress === address.id ? (
              // Render input fields for editing address details.
              <>
                <input
                  type="text"
                  value={editedData?.name}
                  onChange={(e) => handleChange(e, "name")}
                  className="border p-1  2xl:p-[0.25vw] rounded w-full mb-1 2xl:mb-[0.25vw]"
                />
                <input
                  type="text"
                  value={editedData?.address}
                  onChange={(e) => handleChange(e, "address")}
                  className="border p-1  2xl:p-[0.25vw] rounded w-full mb-1 2xl:mb-[0.25vw]"
                />
                <input
                  type="text"
                  value={editedData?.phone}
                  onChange={(e) => handleChange(e, "phone")}
                  className="border p-1  2xl:p-[0.25vw] rounded w-full"
                />
              </>
            ) : (
              // Render the address details when not in edit mode.
              <div className="flex items-start space-x-3 2xl:space-x-[0.75vw]">
                {/* ✅ Checkbox with onChange handler */}
                <InputField
                  name=""
                  type="checkbox"
                  checked={selectedAddressId === address.id}
                  onChange={() => handleCheckboxSelect(address.id)}
                  className="mt-1 2xl:last:mt-[0.25vw] mr-2 2xl:mr-[0.5vw] w-5 h-5 2xl:w-[1.3vw] 2xl:h-[1.3vw] accent-purple-500"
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
          <div className="text-green-600 hover:text-green-800 flex items-center gap-2 2xl:gap-[0.5vw]">
            {editAddress === address.id ? (
              <button
                onClick={handleSave}
                className="text-blue-600 hover:text-blue-800"
              >
                Save
              </button>
            ) : (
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
