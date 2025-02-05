"use client";
import { CommonHero, Rating } from "@/components";
import { ProductFilterSidebar } from "@/components/product-filter-sidebar/ProductFilterSidebar";
import { ProductsData } from "@/constants";
import { ShoppingIcon } from "@/features";
import Image from "next/image";

export function Product() {
  const breadcrumbs = [
    { label: "Categories", href: "#" },
    { label: "Vegetables" },
  ];

  return (
    <div>
      <CommonHero breadcrumbs={breadcrumbs} />
      <div className="p-6">
        <div className="flex space-x-6">
          {/* Sidebar */}
          <div className="w-1/4  p-4 rounded-lg">
            <ProductFilterSidebar />
          </div>

          {/* Products */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-2  gap-6 ">
            {ProductsData.map((product) => (
              <>
                <div
                  key={product.id}
                  className="border rounded-lg shadow-sm p-2 md:w-full  lg:w-[290px] h-[300px] flex flex-col justify-between "
                >
                  <div className="w-[200px] h-[100px] ">
                    {" "}
                    <Image
                      src={product.image}
                      alt={product.name}
                      className="w-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex justify-between items-end">
                    {" "}
                    <div>
                      {" "}
                      <h3 className="text-lg font-bold mt-2 text-[16px]">
                        {product.name}
                      </h3>
                      <Rating rating={Math.round(product.rating)} />
                      <div className="flex items-center gap-4">
                        <p className="text-lg font-semibold text-purple-600  text-[14px]">
                          {product.price}
                        </p>
                        <p className="text-sm line-through text-gray-500 text-[14px]">
                          {product.originalPrice}
                        </p>
                      </div>
                    </div>
                    <div className="rounded-full bg-skyBlue p-2">
                      <ShoppingIcon />
                    </div>
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
