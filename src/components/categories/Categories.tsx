"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SmallChevronDownIcon } from "@/features/icons";
import { useAllCategoryQuery, useSingleSubCategoryQuery } from "@/services";
import { useRouter } from "next/navigation";

export function Categories() {
  const router = useRouter();
  const categoryRef = useRef<HTMLDivElement>(null);

  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null
  );
  const [menuStyles, setMenuStyles] = useState<React.CSSProperties>({});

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

  const toggleDropdown = (
    id: string,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (openDropdownId === id) {
      setOpenDropdownId(null);
      setSelectedCategoryId(null);
    } else {
      setOpenDropdownId(id);
      setSelectedCategoryId(id);
      refetchSubCategory();

      // Position calculation for portal dropdown
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      setMenuStyles({
        position: "absolute",
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width + 50, // Extra width if needed
        zIndex: 9999,
        background: "#fff",
        border: "1px solid #ccc",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      });
    }
  };

  const handleFetchProduct = (subcategoryId: string) => {
    router.push(`/product?category=${subcategoryId}`);
    setOpenDropdownId(null);
    setSelectedCategoryId(null);
  };

  // Outside click close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target as Node)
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
    <div className="bg-customLightPurple px-4 md:px-10 xl:px-[6vw] py-2 category-container relative">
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
                  onClick={(e) => toggleDropdown(category.id, e)}
                  className="w-max flex items-center gap-2 lg:text-[1rem] 2xl:text-[1vw] text-[0.9rem] font-medium"
                >
                  <p>{category.name}</p>
                  <SmallChevronDownIcon />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Subcategory Dropdown using Portal */}
      {openDropdownId &&
        typeof window !== "undefined" &&
        createPortal(
          <ul
            style={menuStyles}
            className="bg-white text-black shadow-xl border border-gray-300 max-h-[250px] overflow-auto"
          >
            {isSubCategoryLoading ? (
              <li className="px-4 py-2 text-gray-500">Loading...</li>
            ) : isSubCategoryError ? (
              <li className="px-4 py-2 text-red-500">Error loading data</li>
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
          </ul>,
          document.body
        )}
    </div>
  );
}
