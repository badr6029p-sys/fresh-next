'use server'

import { getaccesstoken } from '@/schema/access-token'

export async function addtowishlist(productId: string) {
  const token = await getaccesstoken()
  if (!token) throw new Error('unauthorized')

  const res = await fetch(`${process.env.API}/wishlist`, {
    method: 'POST',
    headers: {
      token,
      'content-type': 'application/json',
    },
    body: JSON.stringify({ productId }),
  })

  return res.json()
}
