"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Users, Briefcase } from 'lucide-react';

/** Real photos of our SUVs. */
const SLIDES = [
  { image: '/gmc-fleet/gmc-yukon-2026-with-driver.webp', name: 'GMC Yukon XL 2026', passengers: 7, luggage: 6 },
  { image: '/gmc-fleet/gmc-yukon-front-sunset.webp', name: 'GMC Yukon', passengers: 7, luggage: 4 },
  { image: '/gmc-fleet/chevrolet-suburban-black-suv.webp', name: 'Chevrolet Suburban', passengers: 7, luggage: 6 },
  { image: '/gmc-fleet/chauffeur-driven-gmc-yukon-saudi.webp', name: 'GMC Yukon', passengers: 7, luggage: 4 },
  { image: '/gmc-fleet/chevrolet-tahoe-with-driver.webp', name: 'Chevrolet Tahoe', passengers: 7, luggage: 4 },
  { image: '/gmc-fleet/gmc-yukon-rear-side.webp', name: 'GMC Yukon', passengers: 7, luggage: 4 },
  { image: '/gmc-fleet/vip-gmc-transportation-makkah.webp', name: 'GMC Yukon', passengers: 7, luggage: 4 },
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const selectedVehicles = SLIDES;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % selectedVehicles.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + selectedVehicles.length) % selectedVehicles.length);
  };

  useEffect(() => {
    const count = selectedVehicles.length;
    const timer = setInterval(() => setCurrentIndex((prev) => (prev + 1) % count), 5000);
    return () => clearInterval(timer);
  }, [selectedVehicles.length]);

  const currentCar = selectedVehicles[currentIndex];

  return (
    <div className="relative w-full h-[300px] md:h-[500px] flex items-center justify-center p-4 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 100, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -100, scale: 0.9 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="relative w-full h-full flex flex-col items-center justify-center pt-8"
        >
          {/* Car Image */}
          <div className="relative w-full h-full group rounded-3xl overflow-hidden">
            <Image
              src={currentCar.image}
              alt={currentCar.name}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              priority
            />
          </div>

          {/* Small label, kept off the car */}
          <div className="absolute top-12 left-4 flex items-center gap-3 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-white">
            <span className="text-sm font-black">{currentCar.name}</span>
            <span className="flex items-center gap-1 text-xs text-slate-200"><Users size={12} /> {currentCar.passengers}</span>
            <span className="flex items-center gap-1 text-xs text-slate-200"><Briefcase size={12} /> {currentCar.luggage}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20">
        <button 
          onClick={prevSlide}
          aria-label="Previous photo"
          className="p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-gold-accent hover:text-[#0c1320] transition-all"
        >
          <ChevronLeft size={20} />
        </button>
        
        <div className="flex gap-2">
          {selectedVehicles.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentIndex(i)}
              aria-label={`Show car ${i + 1} of ${selectedVehicles.length}`}
              aria-current={currentIndex === i ? 'true' : undefined}
              className="h-6 min-w-6 flex items-center justify-center"
            >
              <span className={`block h-1 transition-all duration-300 rounded-full ${currentIndex === i ? 'w-8 bg-gold-accent' : 'w-2 bg-white/60'}`} />
            </button>
          ))}
        </div>

        <button 
          onClick={nextSlide}
          aria-label="Next photo"
          className="p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-gold-accent hover:text-[#0c1320] transition-all"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
