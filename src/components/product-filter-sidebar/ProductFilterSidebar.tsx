"use client"
import React, { useState } from "react";
import { ProductCategories, ProductRatings, ProductTags } from "@/constants";
import { FilterIcon } from "@/features";
import { Button } from "../button";
// import { Rating } from "../rating";

export function ProductFilterSidebar() {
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
      <div className="mb-2">
        <Button
          variant="purple"
          title="Filter"
          rightIcon={<FilterIcon />}
          widthClass="w-25"
          heightClass="h-10"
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
                    className="w-4 h-4 text-customLightPurple bg-gray-100 border-gray-300  dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                  />
                  <label className="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                    {data.label}{" "}
                    <span className="text-gray-400">({data.count})</span>
                  </label>
                </div>
              </li>
            </>
          ))}
        </ul>
      </div>
      <div className="w-full bg-gray-400 h-[1px] my-"></div>
      <div className="w-full max-w-md mx-auto">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-semibold">Price</h2>
          <button className="text-sm font-medium text-gray-500">
            <span className="rotate-90 inline-block">^</span>
          </button>
        </div>

        <div className="relative flex items-center mt-4">
          <input
            type="range"
            min="50"
            max="1500"
            value={minPrice}
            onChange={handleMinChange}
            className="absolute z-10 pointer-events-auto w-full h-1 bg-transparent appearance-none"
          />
          <input
            type="range"
            min="50"
            max="1500"
            value={maxPrice}
            onChange={handleMaxChange}
            className="absolute z-10 pointer-events-auto w-full h-1 bg-transparent appearance-none"
          />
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
        <p className="text-sm font-medium text-gray-700 mt-4">
          Price: {minPrice} — {maxPrice}
        </p>
      </div>
      <div className="w-full bg-gray-400 h-[1px] my-4"></div>
      <div className="rating-filter">
        {" "}
        <h3 className="mb-2 font-bold ">Rating</h3>
        <ul className="w-48 text-sm font-medium text-gray-900  dark:bg-gray-700 dark:border-gray-600 dark:text-white">
          {ProductRatings.map((product) => (
            <>
              <li className="" key={product.id}>
                <div className="flex items-center ps-3 gap-2">
                  <input
                    id="vue-checkbox"
                    type="checkbox"
                    defaultValue=""
                    className="w-4 h-4  text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
                  />
                  {/* <Rating rating={Math.round(product.rating)} /> */}

                  <label
                    htmlFor="vue-checkbox"
                    className="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                  >
                    {product.label}
                  </label>
                </div>
              </li>
            </>
          ))}
        </ul>
      </div>
      <div className="w-full bg-gray-400 h-[1px] my-4"></div>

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
                  : "bg-gray-200 text-gray-800"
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