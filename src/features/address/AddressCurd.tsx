"use client";
import { AddAddress, AddressList } from "./address-components";
import { Button } from "@/components";
import {
  IDeleteAddressResponse,
  useCustomerAddressListQuery,
  useDeleteCustomerAddressMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useState } from "react";

interface IAddress {
  id: string;
  name: string;
  address: string;
  phoneNumber: string;
  cityName: string;
  pincode: string;

}
export function AddressCurd() {
  //state for add address model open and close
  const [isModalOpen, setIsModalOpen] = useState(false);

  //state for edit address data store
const [selectedAddress, setSelectedAddress] = useState<IAddress | null>(null);

  //functions for add address model open and close
  // Open Modal (for Add/Edit)
  const handleOpenModal = (addressData : IAddress | null) => {
    setSelectedAddress(addressData);
    setIsModalOpen(true);
  };

  const handleAddOpenModel = ()=>{
        setIsModalOpen(true);

  }
  // Close Modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAddress(null); // Reset selected address
  };
  // Fetch wishlist data using the custom hook
  const { isError, isLoading, data, addressListRefetch } =
    useCustomerAddressListQuery();
  // Ensure data is always an array
  const customerAddressData = data ?? [];
  const hasNoData = customerAddressData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log("rrrrrrrr--->", customerAddressData);

 // Function to edit an address
 const editAddress = (addressData: IAddress | null) => {
  handleOpenModal(addressData); // Open modal with existing address data
};

  // Handle Delete Success
  const handleDeleteSuccessCallback = (data: IDeleteAddressResponse) => {
    alert(data.message); // Show API success message in alert
    addressListRefetch(); // Refresh address list
  };

  // Handle Delete Error
  const handleDeleteErrorCallback = (error: IApiError) => {
    alert("Failed to delete address: " + error.message); // Show API error message in alert
  };

  // Delete mutation hook
  const { onDeleteCustomerAddress } = useDeleteCustomerAddressMutation({
    onSuccessCallback: handleDeleteSuccessCallback,
    onErrorCallback: handleDeleteErrorCallback,
  });

  //if data is not coming then show
  if (shouldRenderFallback) {
    return (
      <p className="text-center mr-[10rem]">Loading or no data available...</p>
    );
  }

  // Function to delete an address with confirmation
  const handleDeleteAddress = (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this address?"
    );
    if (confirmDelete) {
      onDeleteCustomerAddress(id);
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
            onClick={()=>handleAddOpenModel()}
            heightClass="h-[3.2rem] w-[7rem] 2xl:h-[3vw] 2xl:w-[9vw] 2xl:pl-[1vw]"
          />
        </div>

        {/* Address List */}
        <AddressList
          data={customerAddressData}
          onEdit={editAddress}
          onDelete={handleDeleteAddress}
        />
      </div>
      {/* Modal */}
      <AddAddress
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        // onSave={handleSaveCard}
        addressListRefetch={addressListRefetch}
        address={selectedAddress} // Pass selected address for editing
      />
    </div>
  );
}
