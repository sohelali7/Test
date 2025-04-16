import React from 'react'
import {  PaymentDetails, ServiceDetails } from './components'
import { AdminCustomerDetails } from './components/admin-customer-details/AdminCustomerDetails'

export function AdminRequestReturn() {
  
  return (
    <div className='bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] '>
        <AdminCustomerDetails/>
        <ServiceDetails/>
        <PaymentDetails/>
    </div>
  )
}

