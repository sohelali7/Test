"use client";
import { useState } from "react";
import { CategoryTable, Filters } from "./components";
import {
  Button,
  ModalCard,
  PaginationControls,
  VendorHeadingTitle,
} from "@/components";

import * as XLSX from "xlsx";
import { TCategory, useAllCategoryQuery } from "@/services";
import { DropdownModalContent } from "./components/dropdown-Modal-Content";

export const AdminCategory = () => {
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

  const { data: categoryListData, categoryRefetch } = useAllCategoryQuery();

  const categoryData = categoryListData || [];

  const finalFilteredProducts = categoryData.filter((product) => {
    const matchesSearch = filters.search
      ? product.name?.toLowerCase().includes(filters.search.toLowerCase())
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

 const handleExport = () => {
   const transformedData = finalFilteredProducts.map((item, index) => ({
     "Sr. No": index + 1,
     "Category Name": item?.name || "",
   }));

   const worksheet = XLSX.utils.json_to_sheet(transformedData);
   const workbook = XLSX.utils.book_new();
   XLSX.utils.book_append_sheet(workbook, worksheet, "Category");
   XLSX.writeFile(workbook, "Category.xlsx");
 };

  // Modal control states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editCategory, setEditCategory] = useState<TCategory | null>(null);

  const handleAddCategory = () => {
    setEditCategory(null);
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
  const handleEditCategory = (value: TCategory) => {
    setEditCategory(value);
    handleOpenModal();
  };

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] h-full ">
      {/* Heading and Button */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <VendorHeadingTitle
          title="Category Management"
          breadcrumbs={[
            { label: "Dashboard", href: "/admin/Category" },
            { label: "Category" },
          ]}
        />
        <div className="flex flex-wrap gap-2 pl-[10rem] md:pl-0 ">
          <Button
            customeclass=""
            variant="purple"
            title="Add Category"
            onClick={handleAddCategory}
          />
        </div>
      </div>

      {/* Filters and Table */}
      <div className="bg-white rounded-lg shadow-md p-5">
        <Filters
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleExport={handleExport}
        />

        <CategoryTable
          onEditCategory={handleEditCategory}
          paginatedProducts={paginatedProducts}
          categoryRefetch={categoryRefetch}
          currentPage={page}
          pageSize={pageSize}
        />

        <PaginationControls
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      </div>

      {/* Modal */}
      <ModalCard
        isOpen={isModalOpen}
        onClose={handleCancel}
        title="Add Category"
        height="h-[15rem] 2xl:h-[15vw]"
        width="w-[30rem] 2xl:w-[30vw]"
      >
        <DropdownModalContent
          editCategoryData={editCategory}
          onCancel={handleCancel}
          onConfirm={handleClose}
          categoryRefetch={categoryRefetch}
        />
      </ModalCard>
    </div>
  );
};
