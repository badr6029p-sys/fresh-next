import Link from "next/link";
import React from "react";

interface Brand {
  _id: string;
  name: string;
  image: string;
}

async function getBrands(): Promise<Brand[]> {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands", { cache: "no-store" });
  const data = await res.json();
  return data.data;
}

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Brands</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/brand-details/${brand._id}`}
            className="border rounded-lg p-4 hover:shadow-lg transition flex flex-col items-center gap-4"
          >
            <img src={brand.image} alt={brand.name} className="w-full h-32 object-contain" />
            <h2 className="text-center font-semibold">{brand.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
