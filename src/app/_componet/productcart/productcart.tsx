
'use client'

import { Heart } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import Link from 'next/link'

import { addtowishlist } from '@/servises/wishlist/add'
import { removewishlistitem } from '@/servises/wishlist/remove'
import { ProuductItem } from '@/types/productinterface'
import AddBtn from '../addbtn/addbtn'
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function ProductCart({ prod }: { prod: ProuductItem }) {
  const queryClient = useQueryClient()

  const { mutate: addWishlist } = useMutation({
    mutationFn: addtowishlist,
    onSuccess: () => {
      toast.success('Added to wishlist ❤️')
      queryClient.invalidateQueries({ queryKey: ['get-wishlist'] })
    },
    onError: () => toast.error('Login first'),
  })

  return (
    <Card className="relative mx-auto w-full max-w-sm">

      {/* ❤️ WISHLIST */}
      <button
        onClick={() => addWishlist(prod._id)}
        className="absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow"
      >
        <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
      </button>

      <Link href={`/Proudactdatalis/${prod._id}`}>
        <img
          src={prod.imageCover}
          alt={prod.title}
          className="w-full h-64 object-cover rounded-t-lg"
        />

        <CardHeader className="p-4">
          <CardAction>
            <Badge className="bg-emerald-100 text-emerald-800">
              {prod.brand.name}
            </Badge>
          </CardAction>

          <CardTitle>
            {prod.title ? prod.title.split(' ').slice(0, 2).join(' ') : ''}
          </CardTitle>

          <CardDescription>
            <div className="flex justify-between">
              <span className="text-emerald-700 font-bold">
                {prod.price} EGP
              </span>
              <span>{prod.ratingsAverage} ⭐</span>
            </div>
          </CardDescription>
        </CardHeader>
      </Link>

      <AddBtn productId={prod._id} />
    </Card>
  )
}
