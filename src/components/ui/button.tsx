import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Knapp i shadcn-stil med Loimos varianter (Primär, Sekundär, Ljus).
export const buttonVariants = cva(
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40',
  {
    variants: {
      variant: {
        primary: 'bg-forest-800 text-sand-50 hover:bg-forest-700',
        secondary: 'border-[1.5px] border-forest-800 bg-sage text-forest-800 hover:bg-meny',
        light: 'bg-sand-50 text-forest-800 hover:bg-sand-100',
      },
      size: { default: '', sm: 'min-h-11 px-4 text-sm' },
    },
    defaultVariants: { variant: 'primary', size: 'default' },
  },
)

export function Arrow({ className }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export interface ButtonProps
  extends React.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  arrow?: boolean
}

export function Button({ className, variant, size, arrow, children, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  )
}
