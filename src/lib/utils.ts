import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatKr(amount: number) {
  return `${amount.toLocaleString('sv-SE')} kr`
}
