export interface wishlistResponse {
  status: string
  count: number
  data: WishlistItem[]
}

export interface WishlistItem {
  _id: string
  title: string
  price: number
  imageCover: string
  ratingsAverage: number
}
