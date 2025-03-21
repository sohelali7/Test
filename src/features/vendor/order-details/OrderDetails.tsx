import React from 'react'
import { CustomerDetails, PaymentDetails, ProductDetails } from './components'
import { VendorHeadingTitle } from '@/components'
import { useVendorOrderDetailsQuery } from '@/services';

export function OrderDetails(id:string) {
  // Fetch inventory details using the ID
  const { isError, isLoading, data, } = useVendorOrderDetailsQuery(id);

  // Ensure data is always an array  
  const hasNoData = data;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);


  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      {" "}
      <div>
        {/* heading title */}
        <VendorHeadingTitle
          title="Booking Id #45203"
          breadcrumbs={[
            { label: "Dashboard", href: "#" },
            { label: "Order Management", href: "#" },
            { label: "Order Details" }, // no href => not clickable
          ]}
        />
      </div>
    <div className='bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] '>
        <CustomerDetails/>
        <ProductDetails/>
        <PaymentDetails/>
    </div>
    </div>
  )
}

