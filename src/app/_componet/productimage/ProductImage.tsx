'use client'
import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from 'next/image'
import Autoplay from "embla-carousel-autoplay"
export default function ProductImage({images}:{images:string[]}) {
  return <>
  <Carousel
  opts={{
    
    loop: true,
  }}
  plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
>
  
  <CarouselContent>
    
   {images.map((src, i) => (
  <CarouselItem key={i}>
    <Image
      src={src}
      alt={`Product image ${i + 1}`} // ✅ لازم
      width={500}
      height={500}
      className="object-cover rounded-lg"
    />
  </CarouselItem>
))}
  </CarouselContent>
  
</Carousel>
  
  </>
}
