import { Link } from 'react-router-dom'
import { Check, Plus } from 'lucide-react'
import type { Build } from '../types'
import { useParty } from '../store/PartyContext'
import { getMetaStatus } from '../data/meta'
import TierBadge from './TierBadge'

const STATUS_STYLES: Record<string, string> = {
  'Core meta': 'border-gold-500/50 bg-gold-500/10 text-gold-300',
  Viable: 'border-sky-400/40 bg-sky-500/10 text-sky-300',
  'Off-meta': 'border-parchment-400/25 bg-parchment-400/5 text-parchment-400',
  Experimental: 'border-arcane-400/40 bg-arcane-500/10 text-arcane-400',
}

export default function BuildCard({
  build,
  compact = false,
}: {
  build: Build
  compact?: boolean
}) {
  const { isInParty, toggleBuild, partyIds } = useParty()
  const status = getMetaStatus(build.id)
  const statusLabel = status === 'Core meta' ? 'Meta' : status
  const inParty = isInParty(build.id)
  const full = partyIds.length >= 4 && !inParty

  return (
    <div className="card card-hover group relative flex flex-col overflow-hidden">
      <Link to={`/builds/${build.id}`} className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          <TierBadge tier={build.tier} size={compact ? 'sm' : 'md'} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate font-display text-lg font-semibold text-parchment-100 group-hover:text-gold-300">
                {build.name}
              </h3>
              <span className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide ${STATUS_STYLES[status]}`}>
                {statusLabel}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-gold-500/90">{build.split}</p>
          </div>
          <span className="shrink-0 font-display text-xl font-bold text-parchment-300">
            {build.power}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-parchment-400">
          {build.tagline}
        </p>

        {!compact && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {build.roles.slice(0, 4).map((role) => (
              <span key={role} className="chip">
                {role}
              </span>
            ))}
          </div>
        )}
      </Link>

      <div className="flex items-center justify-between border-t border-gold-700/15 px-5 py-3">
        <span className="text-xs text-parchment-400">
          {build.companion ? `Best for ${build.companion}` : 'Any character'}
        </span>
        <button
          type="button"
          onClick={() => toggleBuild(build.id)}
          disabled={full}
          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
            inParty
              ? 'bg-gold-500/15 text-gold-300 hover:bg-blood-500/20 hover:text-blood-500'
              : 'bg-ink-700 text-parchment-300 hover:bg-gold-500/15 hover:text-gold-300 disabled:cursor-not-allowed disabled:opacity-40'
          }`}
          title={inParty ? 'Remove from party' : full ? 'Party is full' : 'Add to party'}
        >
          {inParty ? <Check size={13} /> : <Plus size={13} />}
          {inParty ? 'In party' : 'Add'}
        </button>
      </div>
    </div>
  )
}
