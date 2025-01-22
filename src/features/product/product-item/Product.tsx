import { CommonHero } from '@/components'
import React from 'react'

export function Product() {

  const breadcrumbs = [
    
    { label: "Categories", href: "#" },
    { label: "Vegetables" },
  ];

  return (
    <div>
      <CommonHero breadcrumbs={breadcrumbs} />
    </div>
  )
}

