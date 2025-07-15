"use client";
import React, { useEffect, useState } from "react";
import { FilterIcon } from "@/features";
import { RxCross1 } from "react-icons/rx";
import { Button } from "@/components";
import {
  IWishListGetResponseData,
  useAllCategoryQuery,
} from "@/services";

interface IProductFilterSidebarProps {
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  wishlistData: IWishListGetResponseData[];
  setAllProductFilter: (filtered: IWishListGetResponseData[]) => void;
  defaultCategory: string;
}

export function WishlistSidebar({
  setIsSidebarOpen,
  setAllProductFilter,
  defaultCategory,
  wishlistData,
}: IProductFilterSidebarProps) {
  const [selectedCategory, setSelectedCategory] = useState(defaultCategory);

  const { isError, isLoading, data } = useAllCategoryQuery();
  const shouldRenderFallback =
    isLoading || isError || !data || data.length <= 0;

  useEffect(() => {
    if (defaultCategory) {
      applyCategoryFilter(defaultCategory);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultCategory]);

  const applyCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    const filtered = wishlistData.filter(
      (item) => item.product?.name?.toLowerCase() === category.toLowerCase()
    );
    setAllProductFilter(filtered);
  };

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading...</p>;
  }

  return (
    <div>
      <div className="mb-2 flex justify-between items-center">
        <Button
          customeclass=""
          variant="purple"
          title="Filter"
          rightIcon={<FilterIcon />}
          widthClass="w-25"
          heightClass="h-10"
          onClick={() => applyCategoryFilter(selectedCategory)}
        />
        <RxCross1
          size={24}
          className="text-xl flex lg:hidden cursor-pointer"
          onClick={() => setIsSidebarOpen(false)}
        />
      </div>

      <h3 className="mb-2 font-bold text-[1rem] 2xl:text-[1vw]">
        All Categories
      </h3>
      <ul className="w-full">
        {data.map((category) => (
          <li key={category.id} className="w-full">
            <div className="flex items-center">
              <input
                id={`cat-${category.id}`}
                type="radio"
                value={category.name}
                name="category-radio"
                checked={selectedCategory === category.name}
                onChange={() => applyCategoryFilter(category.name)}
                className="w-4 h-4 border-purple-600"
                style={{ accentColor: "#9333ea" }}
              />
              <label
                htmlFor={`cat-${category.id}`}
                className="w-full py-3 ms-2 text-[0.9rem] font-medium text-black"
              >
                {category.name}
                <span className="text-gray-500 ml-1">({category.count})</span>
              </label>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
