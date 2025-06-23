"use client";
import { useState } from "react";
import { Pagination, SubCategoryTable } from "./components";
import {
  Button,
  ModalCard,
  TableFilterButton,
  VendorHeadingTitle,
} from "@/components";

import * as XLSX from "xlsx";
import { TSubCategory, useSubCategoryQuery } from "@/services";
import { DropdownModalContent } from "./components/dropdown-Modal-Content";

export const AdminSubCategory = () => {
  const [filters, setFilters] = useState({
    Orderid: "",
    Customer: "",
    category: "",
    products: "",
    status: "",
    search: "",
    name: "",
  });
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const { data: SubcategoryListData, singleSubCategoryRefetch } =
    useSubCategoryQuery();
  const subCategoryData = SubcategoryListData || [];

  const finalFilteredProducts = subCategoryData.filter((product) => {
    const matchesSearch = filters.search
      ? product.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.id?.toLowerCase().includes(filters.search.toLowerCase())
      : true;
    return matchesSearch;
  });

  const paginatedProducts = finalFilteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const totalPages = Math.ceil(finalFilteredProducts.length / pageSize);

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const filterStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status,
    }));
  };

  const handleExport = () => {
    const worksheet = XLSX.utils.json_to_sheet(finalFilteredProducts);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "SubCategory");
    XLSX.writeFile(workbook, "Sub Category.xlsx");
  };

  // Modal control states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editsSubCategory, setEditSubCategory] = useState<TSubCategory | null>(
    null
  );

  const handleAddSubCategory = () => {
    setEditSubCategory(null);
    handleOpenModal();
  };
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const handleEditCategory = (value: TSubCategory) => {
    setEditSubCategory(value);
    handleOpenModal();
  };
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] ">
      {/* Heading and Button */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Sub Category Management"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/subcategory" },
            { label: "Sub Category" },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          <Button
            customeclass=""
            variant="purple"
            title="Add SubCategory"
            onClick={handleAddSubCategory}
          />
        </div>
      </div>

      {/* Filters and Table */}
      <div className="bg-white rounded-lg shadow-md p-5">
        <TableFilterButton
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
          filterStatus={filterStatus}
        />

        <SubCategoryTable
          onEditSubCategory={handleEditCategory}
          paginatedProducts={paginatedProducts}
          singleSubCategoryRefetch={singleSubCategoryRefetch}
        />

        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>

      {/* Modal */}
      <ModalCard
        isOpen={isModalOpen}
        onClose={handleCancel}
        title="Add SubCategory"
        height="h-[18rem] 2xl:h-[18vw]"
        width="w-[30rem] 2xl:w-[30vw]"
      >
        <DropdownModalContent
          editSubCategoryData={editsSubCategory}
          onCancel={handleCancel}
          onConfirm={handleClose}
          singleSubCategoryRefetch={singleSubCategoryRefetch}
        />
      </ModalCard>
    </div>
  );
};
