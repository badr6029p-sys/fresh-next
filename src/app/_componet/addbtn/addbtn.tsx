'use client'
import React from 'react'
import { Button } from "@/components/ui/button"
import Link from "next/link";

import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ProuductItem } from "@/types/productinterface"
import { addtocart } from '@/servises/cart/add-product-cart';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export default function AddBtn({  productId}:{productId : string}) {
    const queryclient = useQueryClient();
 const{data , isPending ,error , isError , mutate : addprouducttocart}  = useMutation({
        mutationFn:addtocart,
        onSuccess:(data)=>{
            toast.success(data?.message)
            queryclient.invalidateQueries({queryKey:['get-cart']})
        },
        onError:()=>{
            toast.error('login first')
        }
    })
    console.log(data)
  return <>
  <CardFooter className="flex justify-between p-4">
        <Button onClick={()=>{addprouducttocart(productId)}} className="bg-emerald-700 hover:bg-emerald-600 text-white px-6 py-2 rounded-md transition-colors">
          Add to Cart
        </Button>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
        </svg>
      </CardFooter>
  
  </>
}
