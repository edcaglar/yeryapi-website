"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homepageData } from "@/data/homepage";

const AUTO_ADVANCE_MS = 9000;

export default function Slider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % homepageData.slider.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + homepageData.slider.length) % homepageData.slider.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-6xl mx-auto">
          {/* Slider container */}
          <div className="relative overflow-hidden rounded-lg bg-background border border-border">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {homepageData.slider.map((slide, index) => (
                <div key={`${slide.title}-${index}`} className="w-full flex-shrink-0">
                  <div className="relative h-96 md:h-[28rem] lg:h-[36rem]">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover"
                    />

                    {/* Hover overlay with text at bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-2xl font-bold mb-2">
                          {slide.title}
                        </h3>
                        <p className="text-gray-200 text-lg">
                          {slide.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation buttons */}
            <Button
              variant="ghost"
              size="sm"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background z-10"
              onClick={prevSlide}
              aria-label="Önceki slayt"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background z-10"
              onClick={nextSlide}
              aria-label="Sonraki slayt"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Slide indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {homepageData.slider.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? "bg-orange-primary" : "bg-muted"
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Slayt ${index + 1}'e git`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
