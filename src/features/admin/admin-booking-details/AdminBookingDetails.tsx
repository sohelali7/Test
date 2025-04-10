import React from 'react'
import { CustomerDetails, PaymentDetails, ServiceDetails } from './components'

export function AdminBookingDetails() {
  
  return (
    <div className='bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] '>
        <CustomerDetails/>
        <ServiceDetails/>
        <PaymentDetails/>
    </div>
  )
}

