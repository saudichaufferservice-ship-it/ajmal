import Image from 'next/image';
import { Car } from 'lucide-react';
import type { Vehicle } from '@/data/fleet';

/**
 * Car picture for fleet cards; fills its (relative) parent. Real photos fill the frame, studio cut-outs
 * are shown whole, and a car whose photo is not available yet gets a neutral panel with its name
 * (never a photo of a different model).
 */
export default function CarPhoto({ car, alt, sizes, className = '' }: { car: Vehicle; alt: string; sizes?: string; className?: string }) {
  if (!car.image) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-800 to-slate-950 text-white px-4 text-center">
        <Car size={40} strokeWidth={1.25} className="text-[#C49A6C]" aria-hidden="true" />
        <span className="font-black" dir="ltr">{car.name}</span>
      </div>
    );
  }
  return (
    <Image
      src={car.image}
      alt={alt}
      fill
      sizes={sizes ?? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
      className={`${car.photo ? 'object-cover' : 'object-contain p-3'} ${className}`}
    />
  );
}
