'use server'

import { getaccesstoken } from '@/schema/access-token'

export async function removewishlistitem(productId: string) {
  const token = await getaccesstoken()
  if (!token) throw new Error('unauthorized')

  const res = await fetch(`${process.env.API}/wishlist/${productId}`, {
    method: 'DELETE',
    headers: {
      token,
      'content-type': 'application/json',
    },
  })

  return res.json()
}
