"use client";
import React, { useEffect, useState } from "react";
import { discountData, ProductRatings, ProductTags } from "@/constants";
import { FilterIcon } from "@/features";
import { RxCross1 } from "react-icons/rx";
import { Button, Rating } from "@/components";
import Image from "next/image";
import {
  IProductFilter,
  useAllCategoryQuery,
  useProductFilterQuery,
} from "@/services";

//setIsSidebarOpen: Function to toggle the visibility of the sidebar.

/**
 * Interface for the product filter sidebar props.
 * @param setIsSidebarOpen - Function to toggle the visibility of the sidebar.
 */

interface IProductFilterSidebarProps {
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAllProductFilter: React.Dispatch<React.SetStateAction<IProductFilter[]>>;
}

/**
 * Interface for tag structure.
 * @param id - Unique identifier for the tag.
 * @param label - Display label for the tag.
 */

interface ITag {
  id: string;
  label: string;
}

export function ProductFilterSidebar({
  setIsSidebarOpen,
  setAllProductFilter,
}: IProductFilterSidebarProps) {
  //state for set min price and max price for range slider
  const [minPrice, setMinPrice] = useState(50);
  const [maxPrice, setMaxPrice] = useState(1500);

  const [filterProducts, setFilterProducts] = useState("");
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({});

  //state for select popular tags
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  //function for min price change for range slider
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxPrice - 1);
    setMinPrice(value);
  };

  //function for max price change for range slider
  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minPrice + 1);
    setMaxPrice(value);
  };

  const { data: allProductFilter, ProductFilterRefetch } =
    useProductFilterQuery(filterProducts);

  useEffect(() => {
    if (Array.isArray(allProductFilter)) {
      setAllProductFilter([...allProductFilter]); // clone to ensure new reference
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allProductFilter]);

  const handleSearch = (filters: Record<string, string>) => {
    const result = Object?.entries(filters)
      ?.map(([key, value]) => {
        return `${key}=${encodeURIComponent(value)}`;
      })
      .join("&"); // Update the query string state
    setFilterProducts(result);
    setTimeout(() => {
      ProductFilterRefetch();
    }, 500);
  };

  const handleSelect = (category: string, option: string) => {
    const updatedFilters = { ...selectedOptions, [category]: option };
    setSelectedOptions(updatedFilters);
  };

  const handleSelectTag = (tag: ITag) => {
    handleSelect("tags", tag.label);
    if (selectedTags.includes(tag.id)) {
      setSelectedTags((prevState) => prevState.filter((id) => id !== tag.id)); // Remove tag
    } else {
      setSelectedTags((prevState) => [...prevState, tag.id]); // Add tag
    }
  };
  const { isError, isLoading, data } = useAllCategoryQuery();

  const hasNoData = !data || data.length <= 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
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
          onClick={() => handleSearch(selectedOptions)}
        />
        <RxCross1
          size={24}
          className="text-xl flex lg:hidden cursor-pointer "
          onClick={() => setIsSidebarOpen(false)}
        />
      </div>
      <div>
        <h3 className="mb-2 font-bold text-[1rem] 2xl:text-[1vw] ">
          All Categories
        </h3>
        <ul className="w-full ">
          {data?.map((data) => {
            return (
              <>
                <li className="w-full " key={data.id}>
                  <div className="flex items-center ">
                    <input
                      id="list-radio-license"
                      type="radio"
                      value=""
                      name="list-radio"
                      onClick={() => handleSelect("category", data.name)}
                      className="w-4 h-4 2xl:w-[2vw] 2xl:h-[1.5vw] border-purple-600 focus:ring-purple-500"
                      style={{ accentColor: "#9333ea" }} // Tailwind purple-600 in HEX
                    />
                    <label className="w-full py-3 ms-2 text-[0.9rem] 2xl:text-[1vw] font-medium text-black dark:text-black">
                      {data.name}{" "}
                      <span className="text-gray-500 text-[1rem] 2xl:text-[1vw]">
                        ({data?.count})
                      </span>
                    </label>
                  </div>
                </li>
              </>
            );
          })}
        </ul>
      </div>
      <div className="w-full bg-gray-300 h-[1px] my-4"></div>
      <div className="w-full max-w-md mx-auto">
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-semibold text-[1rem] 2xl:text-[1vw]">Price</h2>
          <button className="text-[0.9rem] 2xl:text-[1vw] font-medium text-black"></button>
        </div>

        <div className="relative flex items-center mt-4">
          {/* Min Price Slider */}
          <input
            type="range"
            min="50"
            max="1500"
            value={minPrice}
            onChange={handleMinChange}
            onClick={() => handleSelect("minPrice", String(minPrice))}
            className="absolute z-10 w-full h-1 bg-transparent appearance-none accent-purple-500"
          />
          {/* Max Price Slider */}
          <input
            type="range"
            min="50"
            max="1500"
            value={maxPrice}
            onChange={handleMaxChange}
            onClick={() => handleSelect("maxPrice", String(maxPrice))}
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

        <p className="text-[0.8rem] 2xl:text-[1vw] font-medium text-black mt-4">
          <span className="text-gray-500 text-[1rem] 2xl:text-[1vw]">
            Price:
          </span>
          {minPrice} — {maxPrice}
        </p>
      </div>
      <div className="w-full bg-gray-300 h-[1px] my-4"></div>
      <div className="rating-filter">
        <h3 className="mb-2 font-bold text-[1rem] 2xl:text-[1vw]">Rating</h3>
        <ul className="w-full text-sm font-medium text-black  dark:bg-lightGray dark:border-lightGray dark:text-white">
          {ProductRatings.map((product) => (
            <>
              <li className="" key={product.id}>
                <div className="flex items-center gap-2 text-center">
                  <input
                    type="checkbox"
                    onClick={() =>
                      handleSelect("rating", String(product.rating))
                    }
                    className="w-5 h-5 accent-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />

                  <Rating rating={Math.round(product.rating ?? 0)} />

                  <label
                    htmlFor="vue-checkbox"
                    className="py-3 text-[0.9rem] 2xl:text-[1vw] font-medium text-black dark:text-black"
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
        <h3 className="mb-3 font-bold text-[1rem] 2xl:text-[1vw]">
          Popular tag
        </h3>
        <div className="flex flex-wrap gap-3">
          {ProductTags.map((tag) => (
            <div
              key={tag.id}
              onClick={() => {
                handleSelectTag(tag);
              }}
              className={`px-3 py-1 text-[0.9rem] 2xl:text-[1vw] rounded-full ${
                selectedTags.includes(tag.id)
                  ? "bg-purple-600 text-white"
                  : "bg-lightGray text-black"
              }`}
            >
              {tag.label}
            </div>
          ))}
        </div>
      </div>
      <div>
        {discountData.map((item, index) => (
          <div key={index} className="">
            {/* <div className="text-center">
              <span className="text-xl font-semibold text-yellow-500">
                {item.discount}
              </span>
              <p className="text-gray-600 text-sm">{item.description}</p>
              <a
                href="#"
                className="text-purple-600 font-medium mt-2 inline-block"
              >
                {item.linkText} &rarr;
              </a>
            </div> */}
            <div className="w-40% md:w-10% h-40% mt-4">
              <Image
                src={item.imageSrc}
                alt="Fresh Vegetables"
                className="rounded-lg w-full h-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
