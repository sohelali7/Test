"use client";
import React, { useEffect, useState } from "react";
import { ProductRatings } from "@/constants";
import { FilterIcon } from "@/features";
import { RxCross1 } from "react-icons/rx";
import { Button, Rating } from "@/components";
// import Image from "next/image";
import {
  IProductFilter,
  useAllCategoryQuery,
  useAllPopularTagQuery,
  useProductFilterQuery,
} from "@/services";
import { PriceRangeSidebar } from "../price-range-sidebar";

// Props interface to control sidebar visibility and filtered product data
interface IProductFilterSidebarProps {
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAllProductFilter: React.Dispatch<React.SetStateAction<IProductFilter[]>>;
  defaultCategory: string;
}

// Tag interface for handling tag selection
interface ITag {
  id: string;
  name: string;
}

export function ProductFilterSidebar({
  setIsSidebarOpen,
  setAllProductFilter,
  defaultCategory,
}: IProductFilterSidebarProps) {
  // Stores query string built from selected filters
  const [filterProducts, setFilterProducts] = useState("");

  // Stores selected values for category, rating, etc.
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({
    category: defaultCategory,
  });

  // Stores selected tag IDs for styling and tracking
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // State for price range selection
  const [minPrice, setMinPrice] = useState(50);
  const [maxPrice, setMaxPrice] = useState(1500);

  // Query hook to fetch filtered products based on query string
  const { data: allProductFilter, ProductFilterRefetch } =
    useProductFilterQuery(filterProducts);
  // Updates the main product list whenever filtered products change
  useEffect(() => {
    if (Array.isArray(allProductFilter)) {
      setAllProductFilter([...allProductFilter]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allProductFilter]);

  useEffect(() => {
    if (defaultCategory) {
      handleSearch({ ...selectedOptions, category: defaultCategory });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultCategory]);
  
  // Builds query string and triggers filter API
  const handleSearch = (filters: Record<string, string>) => {
    const extendedFilters = {
      ...filters,
      minPrice: String(minPrice),
      maxPrice: String(maxPrice),
    };

    // Check if min > max or invalid
    if (Number(minPrice) > Number(maxPrice)) {
      setAllProductFilter([]); // Don't show anything
      return;
    }

    const result = Object.entries(extendedFilters)
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join("&");

    setFilterProducts(result);

    setTimeout(() => {
      ProductFilterRefetch();
    }, 500);
  };

  // Handles selecting category, rating, or other single filters
  const handleSelect = (category: string, option: string) => {
    const updatedFilters = { ...selectedOptions, [category]: option };
    setSelectedOptions(updatedFilters);
  };

  // Handles selecting or deselecting a tag
  const handleSelectTag = (tag: ITag) => {
    handleSelect("tags", tag.name);
    if (selectedTags.includes(tag.id)) {
      // Remove tag if already selected
      setSelectedTags((prev) => prev.filter((id) => id !== tag.id));
    } else {
      // Add tag if not selected
      setSelectedTags((prev) => [...prev, tag.id]);
    }
  };

  // Fetch all available categories using API hook
  const { isError, isLoading, data } = useAllCategoryQuery();
  const hasNoData = !data || data.length <= 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // Fetch all available popular tag using API hook
  const {
    isError: tagerror,
    isLoading: tagloading,
    data: productTags,
  } = useAllPopularTagQuery();
  const hasNoTagData = !productTags || productTags.length === 0;
  const tagShouldRenderFallback = tagloading || tagerror || hasNoTagData;
  
  // Show loading fallback if API is loading or errored
  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading...</p>;
  }

  return (
    <div>
      {/* Top section: Filter button and close icon */}
      <div className="mb-2 flex justify-between items-center">
        <Button
          customeclass=""
          variant="purple"
          title="Filter"
          rightIcon={<FilterIcon />}
          widthClass="w-25"
          heightClass="h-10"
          onClick={() => handleSearch(selectedOptions)}
        />
        <RxCross1
          size={24}
          className="text-xl flex lg:hidden cursor-pointer"
          onClick={() => setIsSidebarOpen(false)}
        />
      </div>

      {/* Category selection section */}
      <div className="">
        <h3 className="mb-2 font-bold text-[1rem] 2xl:text-[1vw]">
          All Categories
        </h3>
        <ul className="w-full">
          {data?.map((data) => (
            <li className="w-full" key={data.id}>
              <div className="flex items-center">
                <input
                  id="list-radio-license"
                  type="radio"
                  value=""
                  name="list-radio"
                  checked={selectedOptions["category"] === data.name}
                  onClick={() => handleSelect("category", data.name)}
                  className="w-4 h-4 2xl:w-[2vw] 2xl:h-[1.5vw] border-purple-600 focus:ringpurple-500"
                  style={{ accentColor: "#9333ea" }}
                />
                <label className="w-full py-3 ms-2 text-[0.9rem] 2xl:text-[1vw] font-medium text-black dark:text-black">
                  {data.name}
                  <span className="text-gray-500 text-[1rem] 2xl:text-[1vw]">
                    ({data?.count})
                  </span>
                </label>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Price range filter component */}
      <div className="w-full max-w-md mx-auto">
        <PriceRangeSidebar
          minPrice={minPrice}
          maxPrice={maxPrice}
          setMinPrice={setMinPrice}
          setMaxPrice={setMaxPrice}
        />
      </div>

      {/* Divider */}
      <div className="w-full bg-gray-300 h-[1px] my-4"></div>

      {/* Rating filter (checkbox-based) */}
      <div className="rating-filter">
        <h3 className="mb-2 font-bold text-[1rem] 2xl:text-[1vw]">Rating</h3>
        <ul className="w-full text-sm font-medium text-black dark:bg-lightGray dark:border-lightGray dark:text-white">
          {ProductRatings.map((product) => (
            <li key={product.id}>
              <div className="flex items-center gap-2 text-center">
                <input
                  type="checkbox"
                  onClick={() => handleSelect("rating", String(product.rating))}
                  className="w-5 h-5 accent-purple-600 border-gray-300 rounded focus:ringpurple-500"
                />
                <Rating rating={Math.round(product.rating ?? 0)} />
                <label className="py-3 text-[0.9rem] 2xl:text-[1vw] font-medium text-black dark:text-black">
                  {product.label}
                </label>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Divider */}
      <div className="w-full bg-gray-300 h-[1px] my-4"></div>

      {/* Tag filter (multi-select) */}

      {tagShouldRenderFallback ? null : (
        <div className="tag-filter">
          <h3 className="mb-3 font-bold text-[1rem] 2xl:text-[1vw]">
            Popular tag
          </h3>
          <div className="flex flex-wrap gap-3">
            {productTags?.map((tag) => (
              <div
                key={tag.id}
                onClick={() => handleSelectTag(tag)}
                className={`px-3 py-1 text-[0.9rem] 2xl:text-[1vw] rounded-full ${
                  selectedTags.includes(tag.id)
                    ? "bg-purple-600 text-white"
                    : "bg-lightGray text-black"
                }`}
              >
                {tag.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Discount images (optional promotional banners) */}
      {/* <div>
        {discountData.map((item, index) => (
          <div key={index} className="">
            <div className="w-40% md:w-10% h-40% mt-4">
              <Image
                src={item.imageSrc}
                alt="Fresh Vegetables"
                className="rounded-lg w-full h-full"
              />
            </div>
          </div>
        ))}
      </div> */}
    </div>
  );
}
