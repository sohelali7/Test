"use client";
import { Button } from '@/components'
import React from 'react'

export function ContactFooter() {
  return (
    <div className="bg-skyBlue px-4 md:px-10 xl:px-[6vw] py-[5vw]">
      <div className='flex lg:flex-row flex-col lg:gap-0 gap-5 items-center justify-between'>
        <h1 className='text-white md:text-[2rem] 2xl:text-[2.2vw] text-[1.5rem] font-bold text-center'>Ready To Join Asrae Marketplace?</h1>
        <div className="flex sm:flex-row flex-col md:gap-8 gap-4">
<Button variant="purple" title="Sign Up as a Seller" />
<Button variant="white" title="Contact Our Team" />
        </div>

      </div>
    </div>
  )
}

// flex-direction: column;
// align-items: center;
// justify-content: space-between;
// gap: 21px;