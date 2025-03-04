"use client";

import { useState } from "react";
import { AddressList } from "./address-components";
import { addressData, Address } from "@/constants/account-part";
import { Button } from "@/components";

export function AddressCurd() {
  const [addresses, setAddresses] = useState<Address[]>(addressData);

  // Function to add a new address
  // const addAddress = () => {
  //   const newAddress: Address = {
  //     name: "New User",
  //     street: "New Street",
  //     city: "New City",
  //     state: "New State",
  //     zip: "00000",
  //     phone: "+1 (555) 000-0000",
  //   };
  //   setAddresses([...addresses, newAddress]);
  // };

  // Function to edit an address
  const editAddress = (index: number) => {
    const updatedAddresses = [...addresses];
    updatedAddresses[index].name =
      prompt("Enter new name:", updatedAddresses[index].name) ||
      updatedAddresses[index].name;
    setAddresses(updatedAddresses);
  };

  // Function to delete an address
  const deleteAddress = (index: number) => {
    if (confirm("Are you sure you want to delete this address?")) {
      const updatedAddresses = addresses.filter((_, i) => i !== index);
      setAddresses(updatedAddresses);
    }
  };

  return (
    <div className=" flex flex-col items-center  pb-[15rem] 2xl:pb-[15vw]">
      <div className="w-full bg-white p-3 rounded-lg shadow-lg">
        {/* Address Header with Add Button */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[1rem] 2xl:text-[1.3vw] 2xl:leading-[1vw] py-4 2xl:py-[1vw] font-bold text-purple-600">
            Address
          </h2>
          <Button
          customeclass=""
            title="Add Address"
            variant="teal"
            // onClick={addAddress}
            heightClass="h-[3.2rem] w-[7rem] 2xl:h-[3vw] 2xl:w-[9vw] 2xl:pl-[1vw]"
          />
        </div>

        {/* Address List */}
        <AddressList
          data={addresses}
          onEdit={editAddress}
          onDelete={deleteAddress}
        />
      </div>
    </div>
  );
}
