'use server'

import { getaccesstoken } from "@/schema/access-token"
import jwt from "jsonwebtoken"

export async function getUserOrders() {
  const token = await getaccesstoken()

  if (!token) {
    throw new Error('Unauthorized')
  }


  const decoded: any = jwt.decode(token)

  const userId = decoded?.id

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
    {
      method: 'GET',
      headers: {
        token: token
      }
    }
  )

  const data = await response.json()
  return data
}
