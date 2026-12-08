export default function RatingBar({
  label,
  value,
  color = 'gold',
}: {
  label: string
  value: number
  color?: 'gold' | 'blood' | 'arcane' | 'sky'
}) {
  const colors = {
    gold: 'bg-gold-500',
    blood: 'bg-blood-500',
    arcane: 'bg-arcane-400',
    sky: 'bg-sky-400',
  }
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-parchment-400">{label}</span>
        <span className="font-semibold text-parchment-200">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-ink-700">
        <div
          className={`h-full rounded-full ${colors[color]} transition-all`}
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  )
}
