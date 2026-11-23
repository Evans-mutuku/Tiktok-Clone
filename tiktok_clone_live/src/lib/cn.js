import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge class names: conditional (clsx) + de-duplicate conflicting Tailwind classes (tailwind-merge). */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
