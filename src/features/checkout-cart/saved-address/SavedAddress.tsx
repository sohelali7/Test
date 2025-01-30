"use client";

import { InputField } from "@/components";
import { useState } from "react";
import { RiEdit2Fill } from "react-icons/ri";

interface Address {
  id: number;
  name: string;
  address: string;
  phone: string;
}

const initialAddresses: Address[] = [
  {
    id: 1,
    name: "Dianne Russell",
    address: "4140 Parker Rd. Allentown, New Mexico 31134",
    phone: "+1 (555) 123-4567",
  },
];

export function SavedAddress() {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [editAddress, setEditAddress] = useState<number | null>(null);
  const [editedData, setEditedData] = useState<Address | null>(null);

  const handleAddressEdit = (address: Address) => {
    setEditAddress(address.id);
    setEditedData({ ...address });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof Address
  ) => {
    if (editedData) {
      setEditedData({ ...editedData, [field]: e.target.value });
    }
  };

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
              <div className="flex items-start space-x-3">
                {/* Checkbox */}
                <InputField
                  name=""
                  type="checkbox"
                  className="mt-1 mr-2 w-5 h-5 2xl:w-[1.3vw] 2xl:h-[1.3vw] accent-purple-500"
                />

                {/* Address Details */}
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
