import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const token = await getToken({ req })

  if (!token) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  const res = await fetch(`${process.env.API}/wishlist`, {
    headers: {
      token: token.token,
      'content-type': 'application/json',
    },
  })

  const data = await res.json()
  return NextResponse.json(data)
}
