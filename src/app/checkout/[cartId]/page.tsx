
import Checkoutform from '@/app/_componet/Checkoutform/Checkoutform'
import React from 'react'


export default async function Checkout({params}:{params:{cartId :string}}) {

  const {cartId }= await params
  return <>
   

  <Checkoutform cartId={cartId}></Checkoutform>

  </>
}
 