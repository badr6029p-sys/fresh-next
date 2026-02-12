export interface cartresponse {
  status: string
  numOfCartItems: number
  cartId: string
  data: cartitem
}

export interface cartitem {
  _id: string
  cartOwner: string
  products: Product[]
  createdAt: string
  updatedAt: string
  __v: number
  totalCartPrice: number
}

export interface Product {
  count: number
  _id: string
  product: ProductDetails
  price: number
}

export interface ProductDetails {
  subcategory: Subcategory[]
  _id: string
  title: string
  quantity: number
  imageCover: string
  category: Category
  brand: Brand
  ratingsAverage: number
  id: string
  price: number
}

export interface Subcategory {
  _id: string
  title: string
  slug: string
  image: string
}

export interface Category {
  _id: string
  name: string
  slug: string
  image: string
}

export interface Brand {
  _id: string
  name: string
  slug: string
  image: string
}
export type shipping={
        details: string,
        phone: string,
        city: string
        }