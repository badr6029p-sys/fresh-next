'use client'

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import image1  from '../../../assets/images/banner-4 (1).jpeg'
import image2  from '../../../assets/images/slider-image-2.jpeg'
import image3  from '../../../assets/images/slider-image-3.jpeg'
import image4  from '../../../assets/images/slider-2.jpeg'
import image5  from '../../../assets/images/blog-img-1.jpeg'
import image6  from '../../../assets/images/blog-img-2.jpeg'
import Image from 'next/image'
export function CarouselDemo() {
  const images = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6
  ]

  // التغيير التلقائي كل ثانيتين
  React.useEffect(() => {
    const interval = setInterval(() => {
      const nextButton = document.querySelector<HTMLButtonElement>("[aria-label='Next']")
      if (nextButton) nextButton.click()
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <Carousel className="w-full">
      <CarouselContent>
        {images.map((src, index) => (
          <CarouselItem key={index}>
            <Card>
              <CardContent className="p-0">
                <Image
                            src={src}
                            alt={`Slide ${index + 1}`}
                           className="w-full h-80 object-cover rounded-lg"
                            priority
                          />
               
                
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
      <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
    </Carousel>
  )
}
