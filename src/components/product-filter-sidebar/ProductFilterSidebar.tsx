"use client";
import React, { useState } from "react";
import { ProductCategories, ProductRatings, ProductTags } from "@/constants";
import { FilterIcon } from "@/features";
import { Button } from "../button";
import { Rating } from "../rating";
import { RxCross1 } from "react-icons/rx";

interface ProductFilterSidebarProps {
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export function ProductFilterSidebar({
  setIsSidebarOpen,
}: ProductFilterSidebarProps) {
  const [minPrice, setMinPrice] = useState(50);
  const [maxPrice, setMaxPrice] = useState(1500);

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxPrice - 1);
    setMinPrice(value);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minPrice + 1);
    setMaxPrice(value);
  };

  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const handleTagClick = (id: string) => {
    setSelectedTags(
      (prev) =>
        prev.includes(id)
          ? prev.filter((tagId) => tagId !== id) // Remove if already selected
          : [...prev, id] // Add if not selected
    );
  };
  return (
    <div>
      <div className="mb-2 flex justify-between items-center">
        <Button
          variant="purple"
          title="Filter"
          rightIcon={<FilterIcon />}
          widthClass="w-25"
          heightClass="h-10"
        />
        <RxCross1
          size={24}
          className="text-xl flex lg:hidden cursor-pointer "
          onClick={() => setIsSidebarOpen(false)}
        />
      </div>
      <div>
        <h3 className="mb-2 font-bold ">All Categories</h3>
        <ul className="w-48 ">
          {ProductCategories.map((data) => (
            <>
              <li className="w-full " key={data.id}>
                <div className="flex items-center ps-3">
                  <input
                    id="list-radio-license"
                    type="radio"
                    value=""
                    name="list-radio"
                    className="w-4 h-4 border-purple-600 focus:ring-purple-500"
                    style={{ accentColor: "#9333ea" }} // Tailwind purple-600 in HEX
                  />
                  <label className="w-full py-3 ms-2 text-sm font-medium text-black dark:text-black">
                    {data.label}{" "}
                    <span className="text-gray-500">({data.count})</span>
                  </label>
                </div>
              </li>
            </>
          ))}
        </ul>
      </div>
      <div className="w-full bg-gray-300 h-[1px] my-4"></div>
      <div className="w-full max-w-md mx-auto">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-semibold">Price</h2>
          <button className="text-sm font-medium text-black"></button>
        </div>

        <div className="relative flex items-center mt-4">
          {/* Min Price Slider */}
          <input
            type="range"
            min="50"
            max="1500"
            value={minPrice}
            onChange={handleMinChange}
            className="absolute z-10 w-full h-1 bg-transparent appearance-none accent-purple-500"
          />
          {/* Max Price Slider */}
          <input
            type="range"
            min="50"
            max="1500"
            value={maxPrice}
            onChange={handleMaxChange}
            className="absolute z-10 w-full h-1 bg-transparent appearance-none accent-purple-500"
          />

          {/* Track */}
          <div className="relative w-full h-1 bg-gray-300 rounded-full">
            <div
              className="absolute h-1 bg-purple-500 rounded-full"
              style={{
                left: `${((minPrice - 50) / (1500 - 50)) * 100}%`,
                right: `${100 - ((maxPrice - 50) / (1500 - 50)) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        <p className="text-sm font-medium text-black mt-4">
          <span className="text-gray-500">Price:</span> {minPrice} — {maxPrice}
        </p>
      </div>
      <div className="w-full bg-gray-300 h-[1px] my-4"></div>
      <div className="rating-filter">
        {" "}
        <h3 className="mb-2 font-bold ">Rating</h3>
        <ul className="w-48 text-sm font-medium text-black  dark:bg-lightGray dark:border-lightGray dark:text-white">
          {ProductRatings.map((product) => (
            <>
              <li className="" key={product.id}>
                <div className="flex items-center ps-3 gap-2">
                  <input
                    type="checkbox"
                    className="w-5 h-5 accent-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />

                  <Rating rating={Math.round(product.rating ?? 0)} />

                  <label
                    htmlFor="vue-checkbox"
                    className="w-full py-3 ms-2 text-sm font-medium text-black dark:text-black"
                  >
                    {product.label}
                  </label>
                </div>
              </li>
            </>
          ))}
        </ul>
      </div>
      <div className="w-full bg-gray-300 h-[1px] my-4"></div>

      <div className="tag-filter">
        {" "}
        <h3 className="mb-3 font-bold ">Popular tag</h3>
        <div className="flex flex-wrap gap-3">
          {ProductTags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => handleTagClick(tag.id)}
              className={`px-3 py-1 text-sm rounded-full ${
                selectedTags.includes(tag.id)
                  ? "bg-purple-600 text-white"
                  : "bg-lightGray text-black"
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
