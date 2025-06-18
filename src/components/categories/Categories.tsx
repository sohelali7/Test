"use client";
import { useState } from "react";
import { SmallChevronDownIcon } from "@/features/icons";
import { useAllCategoryQuery, useSingleSubCategoryQuery } from "@/services";

export function Categories() {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null
  );

  // Fetch all categories
  const {
    isError: isCategoryError,
    isLoading: isCategoryLoading,
    data: categoryData,
  } = useAllCategoryQuery();

  const categoryHasNoData = !categoryData || categoryData.length === 0;
  const categoryShouldRenderFallback =
    isCategoryLoading || isCategoryError || categoryHasNoData;

  // Fetch single subcategory (you said only one comes from API)
  const {
    isError: isSubCategoryError,
    isLoading: isSubCategoryLoading,
    data: fetchedSingleSubCategoryData,
    refetchSubCategory,
  } = useSingleSubCategoryQuery(selectedCategoryId || "");

  const hasNoData = !fetchedSingleSubCategoryData;
  const shouldRenderFallback =
    isSubCategoryLoading || isSubCategoryError || hasNoData;

  const toggleDropdown = (id: string) => {
    if (openDropdownId === id) {
      setOpenDropdownId(null);
      setSelectedCategoryId(null);
    } else {
      setOpenDropdownId(id);
      setSelectedCategoryId(id);
      refetchSubCategory();
    }
  };

  const subCategoryArray = Array.isArray(fetchedSingleSubCategoryData)
    ? fetchedSingleSubCategoryData
    : fetchedSingleSubCategoryData
    ? [fetchedSingleSubCategoryData]
    : [];
  return (
    <div className="bg-customLightPurple px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[1vw] category-container relative">
      <div className="relative whitespace-nowrap">
        {!categoryShouldRenderFallback && (
          <div className="flex gap-6 py-2 text-white 2xl:w-max flex-wrap">
            {categoryData.map((category) => (
              <div key={category.id} className="relative">
                <button
                  onClick={() => toggleDropdown(category.id)}
                  className="w-max flex items-center gap-2 lg:text-[1rem] 2xl:text-[1vw] text-[0.9rem] font-medium"
                >
                  <p>{category.name}</p>
                  <SmallChevronDownIcon />
                </button>

                {/* Subcategory Dropdown */}
                {openDropdownId === category.id &&
                  !shouldRenderFallback &&
                  subCategoryArray.length > 0 && (
                    <ul
                      className="absolute z-20 top-full left-0 mt-2 bg-white text-black rounded-md 
      shadow-xl w-[12rem] 2xl:w-[13vw] overflow-visible border border-gray-300"
                    >
                      {subCategoryArray.map((subCategory) => (
                        <li
                          key={subCategory.id}
                          className="px-4 py-2 hover:bg-gray-200 cursor-pointer text-[1rem] 2xl:text-[1.2vw] text-nowrap"
                        >
                          {subCategory.name}
                        </li>
                      ))}
                    </ul>
                  )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
