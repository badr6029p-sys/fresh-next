import React from "react";
import Link from "next/link";

interface Category {
  _id: string;
  name: string;
  slug: string;
}

async function getCategories(): Promise<Category[]> {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories", {
    cache: "no-store",
  });
  const json = await res.json();
  return json.data;
}

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Categories</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/category-details/${category._id}`}
            className="border rounded-lg p-4 hover:shadow-lg transition text-center"
          >
            <h2 className="text-lg font-semibold">{category.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
