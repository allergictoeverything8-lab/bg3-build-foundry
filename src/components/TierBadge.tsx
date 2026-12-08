import { TIER_META } from '../data/builds'
import type { Tier } from '../types'

export default function TierBadge({
  tier,
  size = 'md',
}: {
  tier: Tier
  size?: 'sm' | 'md' | 'lg'
}) {
  const meta = TIER_META[tier]
  const sizes = {
    sm: 'h-7 w-7 text-sm',
    md: 'h-10 w-10 text-lg',
    lg: 'h-14 w-14 text-2xl',
  }
  return (
    <div
      className={`flex items-center justify-center rounded-lg border font-display font-bold ${meta.ring} ${meta.color} ${sizes[size]}`}
      title={meta.label}
    >
      {tier}
    </div>
  )
}
