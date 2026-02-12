'use client'
import { deletecartitem } from '@/servises/cart/delete'
import { cartresponse } from '@/types/cart-response'
import { useMutation, useQuery } from '@tanstack/react-query'
import React from 'react'
import toast from 'react-hot-toast'
import { useQueryClient } from '@tanstack/react-query';
import { updatecartitem } from '@/servises/cart/update'
import { Button } from '@/components/ui/button'
import { clearcart } from '@/servises/cart/clear-cart'
import cartimage from '../../assets/images/cart.png'
import Image from 'next/image'
import Link from 'next/link';
export default function cart() {
  const queryclient = useQueryClient();
  const { data: cartdata, isError, isLoading } = useQuery<cartresponse>({
    queryKey: ['get-cart'],
    queryFn: async () => {
      const resp = await fetch('/api/cart')
      const payload = await resp.json()
      return payload


    }

  })
  if (isLoading) {
    return <h2>loading</h2>
  }
  if (isError) {
    return <h2>error</h2>
  }
  //delete
  const { mutate: delcartitem, isError: error, isPending } = useMutation({
    mutationFn: deletecartitem,
    onSuccess: () => {
      toast.success('product deleted')
      queryclient.invalidateQueries({ queryKey: ['get-cart'] })
    }, onError: () => {
      toast.error('error')
    }
  })

  //clear
  const { mutate: removecart, data } = useMutation({
    mutationFn: clearcart,
    onSuccess: () => {
      toast.success('cart deleted')
      queryclient.invalidateQueries({ queryKey: ['get-cart'] })
    }, onError: () => {
      toast.error('error')
    }
  })



  //update           updatecartitem
  const { mutate: upcartitem, isError: erro, isPending: load } = useMutation({
    mutationFn: updatecartitem,
    onSuccess: () => {
      toast.success('product upteted')
      queryclient.invalidateQueries({ queryKey: ['get-cart'] })
    }, onError: () => {
      toast.error('error')
    }
  })
  function handleupdate(productId: string, count: number) {
    upcartitem({ productId, count })
  }
  return <>

   {(cartdata?.numOfCartItems ?? 0) > 0 ? (
  <div className="flex gap-5">
    <div className="w-3/4">
      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
            <tr>
              <th scope="col" className="px-16 py-3">
                <span className="sr-only">Image</span>
              </th>
              <th scope="col" className="px-6 py-3 font-medium">Product</th>
              <th scope="col" className="px-6 py-3 font-medium">Qty</th>
              <th scope="col" className="px-6 py-3 font-medium">Price</th>
              <th scope="col" className="px-6 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {cartdata?.data.products.map((prod) => (
              <tr key={prod._id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
                <td className="p-4">
                  <img
                    src={prod.product.imageCover}
                    className="w-16 md:w-24 max-w-full max-h-full"
                    alt={prod.product.title || "Product"}
                  />
                </td>
                <td className="px-6 py-4 font-semibold text-heading">
                  {prod.product.title.split(" ").slice(0, 2).join(" ")}
                </td>
                <td className="px-6 py-4">
                  <form className="max-w-xs mx-auto">
                    <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
                    <div className="relative flex items-center">
                      <button
                        onClick={() => handleupdate(prod.product._id, prod.count - 1)}
                        type="button"
                        className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                      >
                        <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
                      </button>
                      <span className="shrink-0 text-heading border-0 bg-transparent text-sm font-normal focus:outline-none focus:ring-0 mx-5 max-w-[2.5rem] text-center">
                        {prod.count}
                      </span>
                      <button
                        onClick={() => handleupdate(prod.product._id, prod.count + 1)}
                        type="button"
                        className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                      >
                        <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7 7V5" /></svg>
                      </button>
                    </div>
                  </form>
                </td>
                <td className="px-6 py-4 font-semibold text-heading">
                  {prod.price}EGP
                </td>
                <td className="px-6 py-4">
                  <span onClick={() => delcartitem(prod.product._id)} className="font-medium text-fg-danger hover:underline">Remove</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Button onClick={() => removecart()} className="my-4 w-full bg-green-400">Clear cart</Button>
      </div>
    </div>
    <div className="w-1/4 mt-5">
      <div className="border p-5">
        <h2 className="text-xl font-bold my-4">
          NUM OF CART ITEM <span className="text-xl text-green-400">{cartdata?.numOfCartItems ?? 0}</span>
        </h2>
        <h2 className="text-xl font-bold">
          TOTAL Price <span className="text-xl text-green-400">{cartdata?.data.totalCartPrice ?? 0}EGP</span>
        </h2>
        <Button className="my-4 bg-green-400">
          <Link href={`/checkout/${cartdata?.cartId ?? ''}`}>Check out</Link>
        </Button>
      </div>
    </div>
  </div>
) : (
  <Image
    src={cartimage}
    alt="cart"
    width={250}
    height={150}
    priority
  />
)}





  </>
}
