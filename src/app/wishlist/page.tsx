
'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import Image from 'next/image'
import Link from 'next/link'
import { HeartOff } from 'lucide-react'

import { wishlistResponse } from '@/types/wishlist-response'
import { removewishlistitem } from '@/servises/wishlist/remove'
import wishlistImg from '@/assets/images/heart1.png'

export default function Wishlist() {
  const queryClient = useQueryClient()

  const { data, isLoading, isError } = useQuery<wishlistResponse>({
    queryKey: ['get-wishlist'],
    queryFn: async () => {
      const res = await fetch('/api/wishlist')
      return res.json()
    }
  })

  const { mutate: removeItem, isPending } = useMutation({
    mutationFn: removewishlistitem,
    onSuccess: () => {
      toast.success('Removed from wishlist')
      queryClient.invalidateQueries({ queryKey: ['get-wishlist'] })
    },
    onError: () => toast.error('Something went wrong')
  })



  return (
    <section className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-8 text-gray-800">
        ❤️ My Wishlist
      </h1>

     {(data?.count ?? 0) > 0 ? (
  <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
    {data?.data?.map((prod) => (
      <div
        key={prod._id}
        className="group bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
      >
        <Link href={`/Proudactdatalis/${prod._id}`}>
          <div className="relative h-56 bg-gray-50">
            <Image
              src={prod.imageCover}
              alt={prod.title}
              fill
              className="object-contain p-4 group-hover:scale-105 transition-transform"
            />
          </div>

          <div className="p-4">
            <h3 className="font-semibold text-gray-800 line-clamp-2">
              {prod.title.split(' ').slice(0, 2).join(' ')}
            </h3>
            <p className="mt-2 font-bold text-emerald-600">
              {prod.price} EGP
            </p>
          </div>
        </Link>

        <button
          onClick={() => removeItem(prod._id)}
          disabled={isPending}
          className="flex items-center justify-center gap-2 w-full py-3 text-sm font-medium text-red-500 border-t hover:bg-red-50 transition-colors"
        >
          <HeartOff className="w-4 h-4" />
          Remove from wishlist
        </button>
      </div>
    ))}
  </div>
) : (
  <div className="flex flex-col items-center justify-center py-20 text-gray-500">
    <Image
      src={wishlistImg}
      alt="Empty wishlist"
      width={220}
      height={150}
      className="mb-6 opacity-80"
    />
    <p className="text-lg font-medium">
      Your wishlist is empty
    </p>
    <Link
      href="/products"
      className="mt-4 text-emerald-600 hover:underline"
    >
      Browse products
    </Link>
  </div>
)}

    </section>
  )
}
