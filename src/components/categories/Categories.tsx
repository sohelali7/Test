
"use client";
import { useState } from "react";
import { SmallChevronDownIcon } from "@/features/icons";
import { useAllCategoryQuery, 
  // useSubCategoryQuery
 } from "@/services";

export function Categories() {
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);

  const toggleDropdown = (id: number) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  /* Fetching categories */
  const {
    isError: isCategoryError,
    isLoading: isCategoryLoading,
    data: categoryData,
  } = useAllCategoryQuery();

  const categoryHasNoData = !categoryData || categoryData.length <= 0;
  const categoryShouldRenderFallback =
    isCategoryLoading || isCategoryError || categoryHasNoData;

  /* Fetching subcategories */
  // const {
  //   isError: isSubCategoryError,
  //   isLoading: isSubCategoryLoading,
  //   data: subCategoryData,
  // } = useSubCategoryQuery();

  // const hasNoData = !subCategoryData || subCategoryData.length <= 0;
  // const shouldRenderFallback =
  //   isSubCategoryLoading || isSubCategoryError || hasNoData;

  console.log("Categories Data>>>", categoryData);
  // console.log("Subcategories Data>>>", subCategoryData);

  return (
    <div className="bg-customLightPurple px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[1vw] category-container relative">
      {/* Horizontal scroll container */}
      <div className="relative whitespace-nowrap">
        {categoryShouldRenderFallback ? null : (
          <div className="flex gap-6 py-2 text-white w-max">
            {categoryData.map((category) => {
              // Get related subcategories for this category
              // const subcategories = subCategoryData?.filter(
              //   (sub: { categoryId: number }) => sub.categoryId === category.id
              // );

              return (
                <div key={category.id} className="relative">
                  {/* Category Button */}
                  <button
                    onClick={() => toggleDropdown(category.id)}
                    className="w-max flex items-center gap-2 lg:text-[1rem] 2xl:text-[1vw] text-[0.9rem] font-medium"
                  >
                    <p>{category.name}</p>
                    <SmallChevronDownIcon />
                  </button>

                  {/* Subcategory Dropdown */}
                  {/* {shouldRenderFallback
                    ? null
                    : openDropdownId === category.id &&
                      subcategories?.length > 0 && (
                        <ul
                          className="absolute z-20 top-full left-0 mt-2 bg-white text-black rounded-md 
      shadow-xl w-[12rem] 2xl:w-[13vw] overflow-visible border border-gray-300"
                        >
                          {subcategories.map((subcategory) => (
                            <li
                              key={subcategory.id}
                              className="px-4 py-2 hover:bg-gray-200 cursor-pointer text-[1rem] 2xl:text-[1.2vw] text-nowrap"
                              onClick={() =>
                                console.log(`Selected: ${subcategory.name}`)
                              }
                            >
                              {subcategory.name}
                            </li>
                          ))}
                        </ul>
                      )} */}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

