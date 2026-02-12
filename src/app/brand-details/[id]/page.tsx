import React from "react";
import Link from "next/link";
import ProductImage from "@/app/_componet/productimage/ProductImage";
import AddBtn from "@/app/_componet/addbtn/addbtn";
import { ProuductItem } from "@/types/productinterface";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type PageProps = {
  params: Promise<{ id: string }>;
};

interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

// Fetch single brand
async function getBrand(id: string): Promise<Brand | null> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("Fetch brand failed:", error);
    return null;
  }
}

// Fetch products by brand
async function getBrandProducts(id: string): Promise<ProuductItem[]> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${id}`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("Fetch brand products failed:", error);
    return [];
  }
}

export default async function BrandDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const brand = await getBrand(id);
  const products = await getBrandProducts(id);

  if (!brand) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold text-red-500">Brand Not Found</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 flex flex-col gap-10">
      {/* Brand Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{brand.name}</h1>
        <Link href="/brands">
          <Button className="bg-emerald-800 px-6 py-2">Back to Brands</Button>
        </Link>
      </div>

      {/* Brand Image */}
      <div className="flex justify-center mb-6">
        <img src={brand.image} alt={brand.name} className="w-64 h-32 object-contain" />
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <p className="text-gray-600">No products found for this brand.</p>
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
              <Badge variant="secondary">{brand.name}</Badge>
              <p className="text-gray-700 line-clamp-2">{prod.description}</p>
              <div className="flex items-center justify-between mt-2 text-xl font-semibold">
                <span className="text-emerald-800">{prod.price} EGP</span>
                <div className="flex items-center gap-1 text-yellow-400">
                  {prod.ratingsAverage}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                    />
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
