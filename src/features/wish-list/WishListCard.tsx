"use client";

import { WishList } from "./components";

import { useState } from "react";
import { initialWishList, WishListItem } from "@/constants";

export function WishListCard() {
  const [listData, setListData] = useState<WishListItem[]>(initialWishList);
  console.log("first", setListData);
  return (
    <div className="pb-[15rem] 2xl:pb-[15vw]">
   
      <div className="w-full bg-white p-6 rounded-lg shadow-lg">

        <div className="flex justify-between items-center mb-4 2xl:py-[1.5vw]">
          <h2 className="text-lg 2xl:text-[1.5vw] font-semibold text-purple-600">
            WishList
          </h2>
        </div>

        {/* wish List */}
        <WishList data={listData} />
      </div>
    </div>
  );
}
