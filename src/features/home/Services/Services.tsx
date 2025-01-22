import { HeadingTitle } from '@/components/HeadingTitle/HeadingTitle'
import { services } from '@/constants'
import Image from 'next/image'
import React from 'react'

export function Services() {
  return (
    <div className="bg-gray-100 min-h-screen px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
    <div className="max-w-7xl mx-auto ">
     <HeadingTitle title="Services -" subtitle="What Service You Want Book" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {services.map((service) => (
          <div key={service.id} className="bg-white relative   rounded-lg shadow-md overflow-hidden w-[370px] h-[306px] ">
            <Image
              src={service.image}
              alt={service.name}
              className="w-full h-full object-cover"
            />
            <div className="w-full h-[50px] absolute bottom-0 flex items-end justify-center bg-black bg-opacity-50 p-2">
              <h2 className="text-lg font-semibold text-white">{service.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
  )
}

