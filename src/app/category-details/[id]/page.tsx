import React from 'react';
import Link from 'next/link';
import ProductImage from '@/app/_componet/productimage/ProductImage';
import AddBtn from '@/app/_componet/addbtn/addbtn';
// import ProductCard from "@/app/_componet/productcart/productcart";
import { ProuductItem } from '@/types/productinterface';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProductCart } from '@/app/_componet/productcart/productcart';

// Types
type PageProps = { params: Promise<{ id: string }> };

interface Category {
  _id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

interface SubCategory {
  _id: string;
  name: string;
}


async function getCategory(id: string): Promise<Category | null> {
  try {
   
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error('Fetch category failed:', error);
    return null;
  }
}


async function getCategoryProducts(id: string): Promise<ProuductItem[]> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category=${id}`, { cache: 'no-store' });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error('Fetch category products failed:', error);
    return [];
  }
}


async function getCategorySubCategories(categoryId: string): Promise<SubCategory[]> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}/subcategories`, { cache: 'no-store' });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error('Fetch subcategories failed:', error);
    return [];
  }
}


export default async function CategoryDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const category = await getCategory(id);
  const products = await getCategoryProducts(id);
  const subCategories = await getCategorySubCategories(id);

  if (!category) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold text-red-500">Category Not Found</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 flex flex-col gap-10">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{category.name}</h1>
        <Link href="/categories">
          <Button className="bg-emerald-800 px-6 py-2">Back to Categories</Button>
        </Link>
      </div>

      {/* SubCategories */}
      <div>
        <h2 className="text-2xl font-bold mb-4">SubCategories</h2>
        {subCategories.length === 0 ? (
          <p className="text-gray-600">No subcategories available.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {subCategories.map(sub => (
              <Link
                key={sub._id}
                href={`/category-details/${category._id}/subcategories/${sub._id}`}
                className="border rounded-lg p-4 text-center hover:shadow-lg transition"
              >
                {sub.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <p className="text-gray-600">No products found for this category.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((prod) => (
            <Link
              key={prod._id}
              href={`/Proudactdatalis/${prod._id}`}
              className="border rounded-lg p-4 hover:shadow-lg transition flex flex-col gap-4"
            >
              <ProductImage images={prod.images} />
              <h3 className="text-lg font-semibold">{prod.title}</h3>
              <Badge variant="secondary">{prod.brand.name}</Badge>
              <p className="text-gray-700 line-clamp-2">{prod.description}</p>
              <div className="flex items-center justify-between mt-2 text-xl font-semibold">
                <span className="text-emerald-800">{prod.price} EGP</span>
                <div className="flex items-center gap-1 text-yellow-400">
                  {prod.ratingsAverage}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                  </svg>
                </div>
              </div>
              <div className="mt-2">
                <AddBtn productId={prod._id} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
