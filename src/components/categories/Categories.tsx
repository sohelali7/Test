"use client";
import { useState } from "react";
import { SmallChevronDownIcon } from "@/features/icons";
import { useAllCategoryQuery, useSingleSubCategoryQuery } from "@/services";
import { useRouter } from "next/navigation";

export function Categories() {
  const router = useRouter();

  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null
  );

  /* Fetching categories */
  const {
    isError: isCategoryError,
    isLoading: isCategoryLoading,
    data: categoryData,
  } = useAllCategoryQuery();

  const categoryHasNoData = !categoryData || categoryData.length === 0;
  const categoryShouldRenderFallback =
    isCategoryLoading || isCategoryError || categoryHasNoData;

  /* Fetching Single sub categories */
  const {
    isError: isSubCategoryError,
    isLoading: isSubCategoryLoading,
    data: fetchedSingleSubCategoryData,
    refetchSubCategory,
  } = useSingleSubCategoryQuery(selectedCategoryId || "");

  const hasNoData =
    !fetchedSingleSubCategoryData || fetchedSingleSubCategoryData.length === 0;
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

  const handleFetchProduct = (subcategoryId: string) => {
    router.push(`/product?category=${subcategoryId}`);
  };

  return (
    <div className="bg-customLightPurple px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[1vw] category-container relative">
      {/* Horizontal Scroll Container */}
      <div className="relative overflow-x-auto overflow-y-hidden scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent">
        {!categoryShouldRenderFallback && (
          <div className="flex gap-6 py-2 text-white w-max">
            {categoryData.map((category) => (
              <div key={category.id} className="relative flex-shrink-0">
                {/* Category Button */}
                <button
                  onClick={() => toggleDropdown(category.id)}
                  className="flex items-center gap-2 lg:text-[1rem] 2xl:text-[1vw] text-[0.9rem] font-medium whitespace-nowrap"
                >
                  <p>{category.name}</p>
                  <SmallChevronDownIcon />
                </button>

                {/* Subcategory Dropdown */}
                {openDropdownId === category.id && !shouldRenderFallback && (
                  <ul
                    className="absolute z-20 top-full left-0 mt-2 bg-white text-black rounded-md 
                               shadow-xl w-[12rem] 2xl:w-[13vw] border border-gray-300"
                  >
                    {fetchedSingleSubCategoryData[0].subcategories.map(
                      (subcategory) => (
                        <li
                          key={subcategory?.id}
                          onClick={() => handleFetchProduct(subcategory?.id)}
                          className="px-4 py-2 hover:bg-gray-200 cursor-pointer text-[1rem] 2xl:text-[1.2vw] break-words"
                        >
                          {subcategory.name}
                        </li>
                      )
                    )}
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
