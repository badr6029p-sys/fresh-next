
import { console } from 'inspector'
import React from 'react'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link";
import Image from 'next/image'

import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ProuductItem } from "@/types/productinterface"
import ProductImage from '@/app/_componet/productimage/ProductImage';
import AddBtn from '@/app/_componet/addbtn/addbtn';
type prodacttypedatalis = {
  params: {
    id: string
  }
}
export default async function Proudactdatalis(props: prodacttypedatalis) {
  let { id } = await props.params
  console.log(id)
  let response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`, {
    method: "GET",
    cache: 'force-cache'
  })
  let { data: singleproduct }: { data: ProuductItem } = await response.json()
  console.log(singleproduct)
  return <>

    <div className="grid md:grid-cols-3 gap-5 items-center ">
      <div className="md:col-span-1">
        
        <ProductImage images={singleproduct.images}/>

      </div>
     <div className="md:col-span-2 flex flex-col gap-6 p-4">
  
  <div>
    <h1 className="text-3xl font-bold">{singleproduct.title}</h1>
    <Badge variant="secondary" className="mt-2">{singleproduct.brand.name}</Badge>
  </div>

 
  <p className="text-gray-700">{singleproduct.description}</p>

 
  <div className="grid grid-cols-2 gap-4 text-gray-600">
    {singleproduct.category && <p><strong>Category:</strong> {singleproduct.category.name}</p>}
    {singleproduct.color && <p><strong>Color:</strong> {singleproduct.color}</p>}
    {singleproduct.size && <p><strong>Size:</strong> {singleproduct.size}</p>}
    {singleproduct.weight && <p><strong>Weight:</strong> {singleproduct.weight} kg</p>}
    {singleproduct.inStock !== undefined && <p><strong>Stock:</strong> {singleproduct.inStock > 0 ? "Available" : "Out of Stock"}</p>}
    {singleproduct.createdAt && <p><strong>Added on:</strong> {new Date(singleproduct.createdAt).toLocaleDateString()}</p>}
  </div>

 
  <div className="flex items-center gap-6 text-xl font-semibold">
    <span className="text-emerald-800">{singleproduct.price} EGP</span>
    <div className="flex items-center gap-1 text-yellow-400">
      {singleproduct.ratingsAverage}
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
      </svg>
    </div>
  </div>

  
  <div className="flex gap-4 mt-4">
    {/* <Button className="bg-emerald-800 px-6 py-2">Add to Cart</Button> */}
    <AddBtn  productId={singleproduct._id}/>
    
  </div>
</div>


    </div>
  </>
}

