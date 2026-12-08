import { ImageIcon } from 'lucide-react'
// Neutral frame used until real client photographs are supplied.
export default function PhotoSlot({ label = 'Project photo coming soon', className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 bg-neutral-100 text-neutral-400 ${className}`} role="img" aria-label={label}>
      <ImageIcon size={32} strokeWidth={1.25} aria-hidden="true" />
      <span className="text-xs">{label}</span>
    </div>
  )
}
