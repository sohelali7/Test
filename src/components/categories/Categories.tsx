"use client";
import { useEffect, useRef, useState } from "react";
import { SmallChevronDownIcon } from "@/features/icons";
import { useAllCategoryQuery, useSingleSubCategoryQuery } from "@/services";
import { useRouter } from "next/navigation";

export function Categories() {
  const router = useRouter();
  const categoryRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target as Node)
      ) {
        setOpenDropdownId(null);
        setSelectedCategoryId(null);
      }
      if (
        locationRef.current &&
        !locationRef.current.contains(event.target as Node)
      ) {
        setOpenDropdownId(null);
        setSelectedCategoryId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="bg-customLightPurple px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[1vw] category-container relative">
      {/* Horizontal scroll container */}
      <div className="relative whitespace-nowrap">
        {!categoryShouldRenderFallback && (
          <div
            ref={categoryRef}
            className="flex gap-6 py-2 text-white 2xl:w-max flex-nowrap overflow-x-auto scrollbar-hide"
          >
            {categoryData.map((category) => (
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
                {openDropdownId === category.id && (
                  <ul
                    className="absolute z-20 top-full left-0 mt-2 bg-white text-black rounded-md 
                               shadow-xl w-[12rem] 2xl:w-[13vw] overflow-visible border border-gray-300"
                  >
                    {isSubCategoryLoading ? (
                      <li className="px-4 py-2 text-gray-500">Loading...</li>
                    ) : isSubCategoryError ? (
                      <li className="px-4 py-2 text-red-500">
                        Error loading data
                      </li>
                    ) : !fetchedSingleSubCategoryData ||
                      fetchedSingleSubCategoryData.length === 0 ||
                      !fetchedSingleSubCategoryData[0].subcategories.length ? (
                      <li className="px-4 py-2 text-black">No Data</li>
                    ) : (
                      fetchedSingleSubCategoryData[0].subcategories.map(
                        (subcategory) => (
                          <li
                            key={subcategory?.id}
                            onClick={() => handleFetchProduct(subcategory?.id)}
                            className="px-4 py-2 hover:bg-gray-200 cursor-pointer text-[1rem] 2xl:text-[1.2vw] text-wrap"
                          >
                            {subcategory.name}
                          </li>
                        )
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
