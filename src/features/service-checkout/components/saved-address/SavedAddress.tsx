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
  setAddress: (address: Address) => void; //  Optional prop for parent communication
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

  // Handle checkbox select
  const handleCheckboxSelect = (id: string) => {
    setSelectedAddressId(id);
    const selected = addresses.find((a) => a.id === id);
    if (selected && setAddress) {
      setAddress(selected); //  Send selected address to parent
    }
  };

  return (
    <div>
      <h2 className="text-[1.5rem] 2xl:text-[1.5vw] font-semibold mb-3 2xl:mb-[0.75vw]">
        Saved Address
      </h2>

      {addresses.map((address) => (
        <div
          key={address.id}
          className="flex justify-between items-center 2xl:rounded-[0.5vw] border rounded-lg  border-cardViolet bg-white mb-2 p-5 2xl:p-[1.25vw] 2xl:mb-[0.5vw]"
        >
          <div className="w-full  2xl:text-[1vw]">
            {editAddress === address.id ? (
              <>
                <InputField
                  name=""
                  type="text"
                  value={editedData?.name}
                  onChange={(e) => handleChange(e, "name")}
                  className="border p-1 rounded w-full mb-1]"
                />
                <InputField
                  name=""
                  type="text"
                  value={editedData?.address}
                  onChange={(e) => handleChange(e, "address")}
                  className="border p-1 rounded w-full mb-1"
                />
                <InputField
                  name=""
                  type="text"
                  value={editedData?.phone}
                  onChange={(e) => handleChange(e, "phone")}
                  className="border p-1 rounded w-full"
                />
                <InputField
                  name=""
                  type="text"
                  value={editedData?.email}
                  onChange={(e) => handleChange(e, "email")}
                  className="border p-1 rounded w-full"
                />
              </>
            ) : (
              <div className="flex items-start space-x-3">
                {/* Replace only this InputField with native checkbox input */}
                <input
                  name={`select-address-${address.id}`}
                  type="checkbox"
                  checked={selectedAddressId === address.id}
                  onChange={() => handleCheckboxSelect(address.id)}
                  className="mt-1 2xl:mt-[0.25vw] mr-2 2xl:mr-[0.5vw] w-5 h-5 2xl:w-[1.3vw] 2xl:h-[1.3vw] accent-cardViolet"
                />

                <div className="flex flex-col">
                  <p className="font-semibold text-[1rem] 2xl:text-[1.3vw] ">
                    {address.name}
                  </p>
                  <p className="text-[1rem] 2xl:text-[1vw] ">
                    {address.address}
                  </p>
                  <p className="text-[1rem] 2xl:text-[1vw] ">{address.phone}</p>
                  <p className="text-[1rem] 2xl:text-[1vw] ">{address.email}</p>
                </div>
              </div>
            )}
          </div>

          <div className="text-limeGreen hover:text-limeGreen flex items-center gap-2 ml-3">
            {editAddress === address.id ? (
              <button
                onClick={handleSave}
                className="text-darkBlue hover:text-darkBlue"
              >
                Save
              </button>
            ) : (
              <RiEdit2Fill
                size={18}
                onClick={() => handleAddressEdit(address)}
                className="2xl:w-[5vw] 2xl:h-[1.3vw] cursor-pointer"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
