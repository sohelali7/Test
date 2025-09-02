/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useEffect, useState } from "react";
import { ProductRatings } from "@/constants";
import { FilterIcon } from "@/features";
import { RxCross1 } from "react-icons/rx";
import { Button, Rating } from "@/components";
import {
  IProductFilter,
  useAllCategoryQuery,
  useAllPopularTagQuery,
  useProductFilterQuery,
} from "@/services";
import { PriceRangeSidebar } from "../price-range-sidebar";

interface IProductFilterSidebarProps {
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAllProductFilter: React.Dispatch<React.SetStateAction<IProductFilter[]>>;
  defaultCategory: string;
}

interface ITag {
  id: string;
  name: string;
}

export function ProductFilterSidebar({
  setIsSidebarOpen,
  setAllProductFilter,
  defaultCategory,
}: IProductFilterSidebarProps) {
  const [filterProducts, setFilterProducts] = useState("");
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({
    category: defaultCategory,
    rating: "",
  });
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(50);
  const [maxPrice, setMaxPrice] = useState(1500);

  const { data: allProductFilter, ProductFilterRefetch } =
    useProductFilterQuery(filterProducts);

  useEffect(() => {
    if (Array.isArray(allProductFilter)) {
      setAllProductFilter([...allProductFilter]);
    }
  }, [allProductFilter, setAllProductFilter]);

  useEffect(() => {
    if (defaultCategory) {
      setSelectedOptions((prev) => ({ ...prev, category: defaultCategory }));
    }
  }, [defaultCategory]);

  const handleSearch = () => {
    const extendedFilters = {
      ...selectedOptions,
      minPrice: String(minPrice),
      maxPrice: String(maxPrice),
    };

    if (Number(minPrice) > Number(maxPrice)) {
      setAllProductFilter([]);
      return;
    }

    const result = Object.entries(extendedFilters)
      .filter(([_, value]) => value !== "")
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join("&");

    setFilterProducts(result);

    setTimeout(() => {
      ProductFilterRefetch();
    }, 500);
  };

  const handleSelect = (category: string, option: string) => {
    setSelectedOptions((prev) => ({ ...prev, [category]: option }));
  };

  const handleSelectTag = (tag: ITag) => {
    handleSelect("tags", tag.name);
    if (selectedTags.includes(tag.id)) {
      setSelectedTags((prev) => prev.filter((id) => id !== tag.id));
    } else {
      setSelectedTags((prev) => [...prev, tag.id]);
    }
  };

  const { isError, isLoading, data } = useAllCategoryQuery();
  const shouldRenderFallback =
    isLoading || isError || !data || data.length <= 0;

  const {
    isError: tagerror,
    isLoading: tagloading,
    data: productTags,
  } = useAllPopularTagQuery();
  const tagShouldRenderFallback =
    tagloading || tagerror || !productTags || productTags.length === 0;

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading...</p>;
  }

  return (
    <div className=" w-[14rem] 2xl:w-[15vw]">
      {/* Top section */}
      <div className="mb-2 flex justify-between items-center">
        <Button
          customeclass=""
          variant="purple"
          title="Filter"
          rightIcon={<FilterIcon />}
          widthClass="w-25"
          heightClass="h-10"
          onClick={handleSearch} // Only here filter will run
        />
        <RxCross1
          size={24}
          className="text-xl flex lg:hidden cursor-pointer"
          onClick={() => setIsSidebarOpen(false)}
        />
      </div>

      {/* Category section */}
      <div>
        <h3 className="mb-2 font-bold text-[1rem] 2xl:text-[1vw]">
          All Categories
        </h3>
        <ul className="w-full">
          {data?.map((data) => (
            <li className="w-full" key={data.id}>
              <div className="flex items-center">
                <input
                  type="radio"
                  value={data.name}
                  name="list-radio"
                  checked={selectedOptions["category"] === data.name}
                  onClick={() => handleSelect("category", data.name)}
                  className="w-4 h-4 2xl:w-[2vw] 2xl:h-[1.5vw] border-purple-600 focus:ringpurple-500"
                  style={{ accentColor: "#9333ea" }}
                />
                <label className="w-full py-3 ms-2 text-[0.9rem] 2xl:text-[1vw] font-medium text-black dark:text-black">
                  {data.name}{" "}
                  <span className="text-gray-500 text-[1rem] 2xl:text-[1vw]">
                    ({data?.count})
                  </span>
                </label>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range */}
      <div className="w-full max-w-md mx-auto">
        <PriceRangeSidebar
          minPrice={minPrice}
          maxPrice={maxPrice}
          setMinPrice={setMinPrice}
          setMaxPrice={setMaxPrice}
        />
      </div>

      <div className="w-full bg-gray-300 h-[1px] my-4"></div>

      {/* Rating filter */}
      <div className="rating-filter">
        <h3 className="mb-2 font-bold text-[1rem] 2xl:text-[1vw]">Rating</h3>
        <ul className="w-full text-sm font-medium text-black dark:bg-lightGray dark:border-lightGray dark:text-white">
          {ProductRatings.map((product) => (
            <li key={product.id}>
              <div className="flex items-center gap-2 text-center">
                <input
                  type="checkbox"
                  checked={selectedOptions.rating === String(product.rating)}
                  onChange={() => {
                    handleSelect(
                      "rating",
                      selectedOptions.rating === String(product.rating)
                        ? ""
                        : String(product.rating)
                    );
                  }}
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

      <div className="w-full bg-gray-300 h-[1px] my-4"></div>

      {/* Tag filter */}
      {!tagShouldRenderFallback && (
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
    </div>
  );
}
