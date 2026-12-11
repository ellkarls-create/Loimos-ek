import type { BookingStatus } from '@/lib/data'
import { cn } from '@/lib/utils'

// Status visas alltid med ikon + text, aldrig bara färg.
export function StatusBadge({ status }: { status: BookingStatus }) {
  const style = status === 'Bekräftad' ? 'bg-sage text-forest-800' : status === 'Avbokad' ? 'bg-sand-200 text-brown-700' : 'bg-[#f6e3b4] text-[#5a3d12]'
  const icon = status === 'Bekräftad' ? '✓' : status === 'Avbokad' ? '✕' : '◷'
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium', style)}>
      <span aria-hidden="true">{icon}</span>{status}
    </span>
  )
}
