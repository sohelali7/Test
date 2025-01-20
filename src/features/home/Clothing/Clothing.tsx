import { HeadingTitle } from '@/components/heading-title/HeadingTitle'
import { Rating } from '@/components/rating/Rating'
import { ClothingItems, SingleElectronic } from '@/constants'
import Image from 'next/image'
import React from 'react'

export function Clothing() {
    const {name,season,discount,image} = SingleElectronic
  
  return (
     <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
         <HeadingTitle
           title="Glam Up -"
           subtitle="The Ultimate Fashion"
           products={true}
         />
         <div className="mx-auto px-4 py-6">
        
           <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
         
         <div className="bg-purple-50 relative  border rounded-lg shadow-md text-center  flex flex-col items-center w-full lg:w-[280px] lg:h-[400px] md:h-[300px] sm:h-[300px] h-[280px] mx-auto  ">
             <div className="absolute top-2 flex flex-col items-center justify-start ">
             <p className="font-semibold">{season}</p>
             <h1 className="text-darkBlue font-bold	my-2 text-[30px]">{name}</h1>

              <h1 className="text-darkBlue font-bold	 text-[30px]">{discount}</h1>
               
             </div>
   
               <Image
                 src={image}
                 alt="Summer Sale"
                 className="w-full h-full lg:h-[265px] rounded-lg object-cover lg:absolute lg:bottom-0"
               />
             </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 col-span-3">
                  {ClothingItems.map((product) => (
                    <>
                      <div  key={product.id} className="border rounded-lg shadow-sm p-2 md:w-[200px] h-[400px] w-[350px] flex flex-col items-center ">
                        <div>
                          {" "}
                          <Image
                            src={product.image}
                            alt={product.name}
                            className="w-[250px] h-[300px] object-cover rounded-lg"
                          />
                        </div>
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
                      </div>
                    </>
                  ))}
                </div>
           </div>
         </div>
       </div>
  )
}

