"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Languages } from 'lucide-react';
import { arabicPathFor, englishPathFor } from '@/data/ar/slugs';

/** Links to the same page in the other language (or that language's home page). */
export default function LanguageSwitch({ to, className = '' }: { to: 'ar' | 'en'; className?: string }) {
  const pathname = usePathname() ?? '/';
  const href = to === 'ar' ? arabicPathFor(pathname) : englishPathFor(pathname);
  return (
    <Link href={href} hrefLang={to} lang={to} className={`inline-flex items-center gap-1.5 ${className}`}>
      <Languages size={14} />
      {to === 'ar' ? 'العربية' : 'English'}
    </Link>
  );
}
