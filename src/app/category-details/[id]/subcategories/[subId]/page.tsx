// src/app/category-details/[id]/subcategories/[subId]/page.tsx
import React from "react";
import {ProductCart} from "@/app/_componet/productcart/productcart"; 
import { ProuductItem } from "@/types/productinterface";

type PageProps = {
  params: Promise<{ id: string; subId: string }>; 
};


async function getSubCategoryProducts(subId: string): Promise<ProuductItem[]> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?subcategory=${subId}`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("Fetch subcategory products failed:", error);
    return [];
  }
}

export default async function SubCategoryDetailsPage({ params }: PageProps) {

  const { subId } = await params;
  const products = await getSubCategoryProducts(subId);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Products in SubCategory</h1>

      {products.length === 0 ? (
        <p className="text-gray-600">No products found.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((prod) => (
            <ProductCart key={prod._id} prod={prod} />
          ))}
        </div>
      )}
    </div>
  );
}
