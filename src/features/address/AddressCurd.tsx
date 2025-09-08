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
import { toast } from "react-toastify";

interface IAddress {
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

export function AddressCurd() {
  //state for add address model open and close
  const [isModalOpen, setIsModalOpen] = useState(false);

  //state for edit address data store
  const [selectedAddress, setSelectedAddress] = useState<IAddress | null>(null);

  // ✅ delete popup state
  const [deleteId, setDeleteId] = useState<string | null>(null);

  //functions for add address model open and close
  const handleOpenModal = (addressData: IAddress | null) => {
    setSelectedAddress(addressData);
    setIsModalOpen(true);
  };

  const handleAddOpenModel = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAddress(null);
  };

  const { isError, isLoading, data, addressListRefetch } =
    useCustomerAddressListQuery();

  const customerAddressData = data ?? [];
  const hasNoData = customerAddressData.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // Handle Delete Success
  const handleDeleteSuccessCallback = (data: IDeleteAddressResponse) => {
    toast.success(data.message);
    addressListRefetch();
  };

  // Handle Delete Error
  const handleDeleteErrorCallback = (error: IApiError) => {
    toast.error("Failed to delete address: " + error.message);
  };

  // Delete mutation hook
  const { isPending: addressDelete, onDeleteCustomerAddress } =
    useDeleteCustomerAddressMutation({
      onSuccessCallback: handleDeleteSuccessCallback,
      onErrorCallback: handleDeleteErrorCallback,
    });

  // Function to edit an address
  const editAddress = (addressData: IAddress | null) => {
    handleOpenModal(addressData);
  };

  // ✅ Delete with popup
  const handleDeleteAddress = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      onDeleteCustomerAddress(deleteId);
      setDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setDeleteId(null);
  };

  if (shouldRenderFallback) {
    return (
      <p className="text-center mr-[10rem] 2xl:mr-[2.5vw]">Loading data...</p>
    );
  }

  return (
    <div className=" flex flex-col items-center  pb-[15rem] 2xl:pb-[15vw]">
      <div className="w-full bg-white p-3 2xl:p-[0.75vw] rounded-lg 2xl:rounded-[0.5vw] shadow-lg">
        {/* Address Header with Add Button */}
        <div className="flex justify-between items-center mb-4 2xl:mb-[1vw]">
          <h2 className="text-[1.2rem] 2xl:text-[1.2vw] font-semibold text-customLightPurple ">
            Address
          </h2>

          <Button
            customeclass=""
            title="Add Address"
            variant="teal"
            onClick={handleAddOpenModel}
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

      {/* Add/Edit Modal */}
      <AddAddress
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        addressListRefetch={addressListRefetch}
        address={selectedAddress}
      />

      {/* ✅ Delete Confirmation Popup */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[20rem] md:w-[30rem] 2xl:w-[30vw] 2xl:h-[8vw] text-center">
            <h2 className="text-[1rem] 2xl:text-[1vw] font-semibold mb-4">
              Are you sure you want to delete this address?
            </h2>
            <div className="flex justify-center gap-4">
              <Button
                customeclass="2xl:h-[3vw] "
                title={addressDelete ? "Deleting..." : "Confirm"}
                onClick={confirmDelete}
                isLoading={addressDelete}
                variant="purple"
                widthClass="w-[8rem]"
              />
              <Button
                customeclass="2xl:h-[3vw] "
                title="Cancel"
                onClick={cancelDelete}
                variant="secondary"
                widthClass="w-[8rem]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
