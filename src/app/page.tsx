'use client'

import React, { useEffect, useState } from "react";
// import { prouductitem } from "@/types/productinterface";
import { ProuductItem } from "@/types/productinterface";
import { ProductCart } from "./_componet/productcart/productcart";
import Image from "next/image";
import image1 from '../assets/images/banner-4 (1).jpeg'
import image2 from '../assets/images/slider-image-2.jpeg'
import image3 from '../assets/images/slider-image-3.jpeg'
import image4 from '../assets/images/slider-2.jpeg'
import image5 from '../assets/images/blog-img-1.jpeg'
import image6 from '../assets/images/blog-img-2.jpeg'


function CarouselDemo() {
  const images = [image1, image2, image3, image4, image5, image6];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-80 relative overflow-hidden rounded-lg mb-10">
      {images.map((src, i) => (
        <Image
          key={i}
          src={src}
          alt={`Slide ${i + 1}`}
          className={`absolute w-full h-80 object-cover transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}
          priority
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [products, setProducts] = useState<ProuductItem[]>([]);

  useEffect(() => {
    fetch('https://ecommerce.routemisr.com/api/v1/products')
      .then(res => res.json())
      .then(data => setProducts(data.data));
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen px-6 py-10">
      <CarouselDemo />
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Products</h1>

      <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products.map(prod => (
          <ProductCart
            key={prod._id}
            prod={{
              ...prod,
              title: prod.title ? prod.title.split(' ').slice(0, 2).join(' ') : ''
            }}
          />
        ))}
      </div>
    </div>
  );
}
